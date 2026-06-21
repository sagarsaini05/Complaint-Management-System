"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, RegisterFormValues } from "@/lib/validators/authSchema";
import { registerStudent, signInWithGoogle } from "@/lib/firebase/auth";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { GraduationCap } from "lucide-react";
import Link from "next/link";

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);
    try {
      await registerStudent(data.email, data.password, data.name, data.rollNo);
      toast.success("Registration successful! Please verify your email.");
      router.push("/verify-email");
    } catch (error: any) {
      toast.error(error.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      await signInWithGoogle();
      toast.success("Registration successful!");
      router.push("/student/dashboard");
    } catch (error: any) {
      toast.error(error.message || "Google sign-in failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] py-20 flex items-center justify-center bg-dseu-light">
      <div className="container mx-auto px-4 max-w-lg">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-12">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center p-4 bg-dseu-light rounded-2xl text-dseu-primary mb-4">
              <GraduationCap size={32} />
            </div>
            <h2 className="text-3xl font-bold font-heading text-dseu-primary">Student Registration</h2>
            <p className="text-gray-500 mt-2">Join the DSEU digital community</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Full Name"
              placeholder="Sagar"
              {...register("name")}
              error={errors.name?.message}
            />
            <Input
              label="Roll Number"
              placeholder="231111009500"
              {...register("rollNo")}
              error={errors.rollNo?.message}
            />
            <Input
              label="Email Address"
              type="email"
              placeholder="Sagar23111@gmail.com"
              {...register("email")}
              error={errors.email?.message}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                {...register("password")}
                error={errors.password?.message}
              />
              <Input
                label="Confirm Password"
                type="password"
                placeholder="••••••••"
                {...register("confirmPassword")}
                error={errors.confirmPassword?.message}
              />
            </div>
            
            <Button 
              type="submit" 
              fullWidth 
              isLoading={isLoading}
              className="mt-4"
            >
              Create Account
            </Button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-300"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-gray-500">Or registration via</span>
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
            Sign up with Google
          </Button>

          <p className="text-center mt-8 text-sm text-gray-600">
            Already have an account?{" "}
            <Link href="/login" className="text-dseu-primary font-bold hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
