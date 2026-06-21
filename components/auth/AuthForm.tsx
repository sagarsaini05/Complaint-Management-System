"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormValues } from "@/lib/validators/authSchema";
import { loginUser, signInWithGoogle } from "@/lib/firebase/auth";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { UserRole } from "@/types";
import { getUserData } from "@/lib/firebase/firestore";
import { useAuthStore } from "@/lib/store/authStore";

interface AuthFormProps {
  role: UserRole;
  showGoogle?: boolean;
}

export const AuthForm: React.FC<AuthFormProps> = ({ role, showGoogle = false }) => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    // Intercept staff IDs entered in the student portal and redirect them
    if (data.email.toUpperCase().startsWith("FACULTY_") || data.email.toUpperCase().startsWith("DIRECTOR_")) {
      toast.error("Staff credentials detected. Redirecting to Staff Secure Portal...");
      setTimeout(() => {
        router.push("/staff-login");
      }, 1500);
      return;
    }

    setIsLoading(true);
    try {
      const firebaseUser = await loginUser(data.email, data.password);
      const userData = await getUserData(firebaseUser.uid);
      
      if (userData && userData.role === role) {
        // Pre-hydrate global store manually to avoid race-condition redirect loops
        useAuthStore.getState().setUser({
          ...userData,
          emailVerified: firebaseUser.emailVerified
        } as any);
        useAuthStore.getState().setLoading(false);

        toast.success("Login successful!");
        router.push(`/${role}/dashboard`);
      } else {
        toast.error(`Invalid credentials for ${role} role`);
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to login");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      const fbUser = await signInWithGoogle();
      const userData = await getUserData(fbUser.uid);
      
      const userRole = userData?.role || "student";
      
      // Pre-hydrate global store manually to avoid race-condition redirect loops
      useAuthStore.getState().setUser({
        ...userData,
        role: userRole,
        emailVerified: fbUser.emailVerified
      } as any);
      useAuthStore.getState().setLoading(false);

      toast.success("Google sign-in successful!");
      router.push(`/${userRole}/dashboard`);
    } catch (error: any) {
      toast.error(error.message || "Google sign-in failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6 w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          {...register("email")}
          error={errors.email?.message}
        />
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          {...register("password")}
          error={errors.password?.message}
        />
        <Button 
          type="submit" 
          fullWidth 
          isLoading={isLoading}
          className="mt-2"
        >
          Login as {role.charAt(0).toUpperCase() + role.slice(1)}
        </Button>
      </form>

      {showGoogle && (
        <>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-300"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-gray-500">Or continue with</span>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            fullWidth
            onClick={handleGoogleSignIn}
            disabled={isLoading}
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="mr-2 h-4 w-4" />
            Sign in with Google
          </Button>
        </>
      )}

      {role === "student" && (
        <p className="text-center text-sm text-gray-600">
          New student?{" "}
          <button 
            type="button"
            onClick={() => router.push("/register")}
            className="text-dseu-primary font-bold hover:underline"
          >
            Register here
          </button>
        </p>
      )}

      {role !== "student" && (
        <p className="text-center text-xs text-gray-400 italic">
          Use your college-provided credentials provided by administrator.
        </p>
      )}
    </div>
  );
};
