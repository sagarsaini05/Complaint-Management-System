"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { validateStaffMember } from "@/lib/actions/staffAuth";
import { useAuthStore } from "@/lib/store/authStore";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ShieldCheck, ArrowLeft, Lock } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function StaffLoginPage() {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { user, setUser, isLoading: isAuthLoading } = useAuthStore();

  React.useEffect(() => {
    if (user && !isAuthLoading && (user.role === "faculty" || user.role === "director")) {
      router.push(`/${user.role}/dashboard`);
    }
  }, [user, isAuthLoading, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginId || !password) {
      toast.error("Please fill all fields");
      return;
    }

    setIsLoading(true);
    try {
      const result = await validateStaffMember(loginId, password);
      if (result.success && result.user) {
        // Since we are using a custom loginId, we manually sync with the global auth store
        // In a full production app, you might create a custom Firebase token or use a session
        setUser(result.user as any);
        toast.success(`Welcome back, ${result.user.name}`);
        router.push(`/${result.user.role}/dashboard`);
      } else {
        toast.error(result.message || "Login failed");
      }
    } catch (err) {
      toast.error("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dseu-primary flex flex-col justify-center py-12 px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-white/10 rounded-2xl">
            <ShieldCheck className="text-dseu-secondary h-12 w-12" />
          </div>
        </div>
        <h2 className="text-center text-3xl font-extrabold text-white font-heading">
          Staff Secure Portal
        </h2>
        <p className="mt-2 text-center text-sm text-blue-200">
          DSEU Rajokari Campus Administration
        </p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 sm:mx-auto sm:w-full sm:max-w-md"
      >
        <div className="bg-white py-10 px-6 shadow-2xl rounded-3xl sm:px-12 border border-white/20">
          <form className="space-y-6" onSubmit={handleLogin}>
            <Input
              label="Staff ID"
              placeholder="e.g. FACULTY_RAJ001"
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
              disabled={isLoading}
            />

            <Input
              label="Secure Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
            />

            <div className="pt-2">
              <Button 
                type="submit" 
                fullWidth 
                isLoading={isLoading}
                className="bg-dseu-primary hover:bg-dseu-primary/90"
              >
                <Lock className="mr-2 h-4 w-4" />
                Authenticate Link
              </Button>
            </div>
          </form>

          <div className="mt-8">
            <Link href="/" className="inline-flex items-center text-sm text-gray-500 hover:text-dseu-primary transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to main portal
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
