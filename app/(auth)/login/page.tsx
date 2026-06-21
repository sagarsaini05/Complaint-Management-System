"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";
import { LoginSection } from "@/components/home/LoginSection";

export default function LoginPage() {
  const { user, isLoading } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (user && !isLoading) {
      router.push(`/${user.role}/dashboard`);
    }
  }, [user, isLoading, router]);

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-dseu-light">
      <LoginSection />
    </div>
  );
}
