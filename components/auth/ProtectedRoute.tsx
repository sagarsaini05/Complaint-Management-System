"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";
import { Loader } from "@/components/ui/Loader";
import { UserRole } from "@/types";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  allowedRoles 
}) => {
  const { user, isLoading } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        if (pathname !== "/login" && pathname !== "/register") {
          router.push("/login");
        }
      } else if (allowedRoles && !allowedRoles.includes(user.role)) {
        if (pathname !== "/") {
          router.push("/");
        }
      } else if (user.role === "student" && !user.emailVerified) {
        if (pathname !== "/verify-email") {
          router.push("/verify-email");
        }
      }
    }
  }, [user, isLoading, router, allowedRoles, pathname]);

  if (isLoading) {
    return <Loader fullPage />;
  }

  if (!user) return null;

  if (allowedRoles && !allowedRoles.includes(user.role)) return null;

  if (user.role === "student" && !user.emailVerified) return null;

  return <>{children}</>;
};
