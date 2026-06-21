"use client";

import React from "react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Sidebar } from "@/components/layout/Sidebar";
import { StudentDashboard } from "@/components/dashboard/StudentDashboard";

export default function StudentDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["student"]}>
      <div className="flex min-h-screen bg-dseu-light">
        <Sidebar role="student" />
        <main className="flex-1 p-4 md:p-8 lg:p-12">
          <StudentDashboard />
        </main>
      </div>
    </ProtectedRoute>
  );
}
