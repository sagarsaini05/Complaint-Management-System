"use client";

import React from "react";
import { GraduationCap } from "lucide-react";
import { AuthForm } from "@/components/auth/AuthForm";

export const LoginSection = () => {
  return (
    <section id="login" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden max-w-lg mx-auto relative">
          <div className="absolute top-0 right-0 p-4 bg-dseu-primary text-white rounded-bl-3xl shadow-lg">
            <GraduationCap size={28} />
          </div>
          
          <div className="p-8 sm:p-10">
            <div className="mb-8">
              <h2 className="text-3xl font-extrabold text-dseu-primary tracking-tight font-heading">
                Student Login
              </h2>
              <p className="text-gray-500 mt-2 text-sm font-medium">Welcome back! Access your grievance portal.</p>
            </div>

            <AuthForm role="student" showGoogle={true} />

            <div className="mt-8 pt-6 border-t border-gray-100 text-center bg-gray-50/50 -mx-8 -mb-10 p-6">
              <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mb-2">Administration</p>
              <a href="/staff-login" className="text-sm font-bold text-dseu-secondary hover:text-dseu-primary transition-colors flex items-center justify-center">
                Access Secure Staff Portal &rarr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
