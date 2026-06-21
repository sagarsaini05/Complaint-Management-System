"use client";

import React from "react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { Sidebar } from "@/components/layout/Sidebar";
import { useAuthStore } from "@/lib/store/authStore";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { User, Mail, Hash, Calendar, ShieldCheck } from "lucide-react";
import { formatDate } from "@/lib/utils/formatDate";

export default function ProfilePage() {
  const { user } = useAuthStore();

  return (
    <ProtectedRoute allowedRoles={["student"]}>
      <div className="flex min-h-screen bg-dseu-light">
        <Sidebar role="student" />
        <main className="flex-1 p-4 md:p-8 lg:p-12">
          <div className="max-w-3xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold font-heading text-dseu-primary">My Profile</h1>
            
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="h-32 bg-dseu-primary relative">
                <div className="absolute -bottom-12 left-8">
                  <Avatar name={user?.name || ""} size="xl" className="border-4 border-white shadow-lg" />
                </div>
              </div>
              
              <div className="pt-16 pb-8 px-8">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h2 className="text-2xl font-bold text-dseu-primary">{user?.name}</h2>
                    <p className="text-gray-500 font-medium">Student at DSEU</p>
                  </div>
                  <Button variant="outline" size="sm">Edit Profile</Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center space-x-4 p-4 bg-dseu-light rounded-2xl">
                    <Mail className="text-dseu-primary" size={20} />
                    <div>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Email</p>
                      <p className="text-sm font-semibold text-dseu-primary">{user?.email}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 p-4 bg-dseu-light rounded-2xl">
                    <Hash className="text-dseu-primary" size={20} />
                    <div>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Roll Number</p>
                      <p className="text-sm font-semibold text-dseu-primary">{user?.rollNo || "N/A"}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 p-4 bg-dseu-light rounded-2xl">
                    <Calendar className="text-dseu-primary" size={20} />
                    <div>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Joined</p>
                      <p className="text-sm font-semibold text-dseu-primary">{formatDate(user?.createdAt)}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 p-4 bg-dseu-light rounded-2xl">
                    <ShieldCheck className="text-dseu-primary" size={20} />
                    <div>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Status</p>
                      <p className="text-sm font-semibold text-green-600">
                        {user?.emailVerified ? "Verified User" : "Pending Verification"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
