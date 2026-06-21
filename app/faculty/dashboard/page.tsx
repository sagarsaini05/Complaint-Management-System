"use client";

import React from "react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Sidebar } from "@/components/layout/Sidebar";
import { FacultyDashboard } from "@/components/dashboard/FacultyDashboard";

export default function FacultyDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["faculty"]}>
      <div className="flex min-h-screen bg-dseu-light">
        <Sidebar role="faculty" />
        <main className="flex-1 p-4 md:p-8 lg:p-12">
          <FacultyDashboard />
        </main>
      </div>
    </ProtectedRoute>
  );
}
