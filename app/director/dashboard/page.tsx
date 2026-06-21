"use client";

import React from "react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Sidebar } from "@/components/layout/Sidebar";
import { DirectorDashboard } from "@/components/dashboard/DirectorDashboard";

export default function DirectorDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={["director"]}>
      <div className="flex min-h-screen bg-dseu-light">
        <Sidebar role="director" />
        <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-y-auto">
          <DirectorDashboard />
        </main>
      </div>
    </ProtectedRoute>
  );
}
 