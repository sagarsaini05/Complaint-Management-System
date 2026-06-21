"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { 
  Users, 
  FileText, 
  History, 
  ShieldCheck, 
  Settings, 
  HelpCircle,
  LayoutDashboard
} from "lucide-react";
import { useAuthStore } from "@/lib/store/authStore";

interface SidebarProps {
  role: "student" | "faculty" | "director";
}

export const Sidebar: React.FC<SidebarProps> = ({ role }) => {
  const pathname = usePathname();
  
  const studentLinks = [
    { name: "My Dashboard", href: "/student/dashboard", icon: LayoutDashboard },
    { name: "My Profile", href: "/student/profile", icon: HelpCircle },
  ];

  const facultyLinks = [
    { name: "Resolve Portal", href: "/faculty/dashboard", icon: ShieldCheck },
  ];

  const directorLinks = [
    { name: "University Stats", href: "/director/dashboard", icon: LayoutDashboard },
  ];

  const links = role === "student" ? studentLinks : role === "faculty" ? facultyLinks : directorLinks;

  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col h-full sticky top-[64px] hidden lg:flex">
      <div className="flex-1 py-8 px-4">
        <nav className="space-y-2">
          {links.map((link) => {
            const isActive = pathname === link.href;
            
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`
                  flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group
                  ${isActive 
                    ? "bg-dseu-primary text-white shadow-lg shadow-dseu-primary/20" 
                    : "text-gray-500 hover:bg-dseu-light hover:text-dseu-primary"
                  }
                `}
              >
                <link.icon 
                  size={20} 
                  className={isActive ? "text-white" : "text-gray-400 group-hover:text-dseu-primary"} 
                />
                <span className="font-semibold text-sm">{link.name}</span>
                
                {isActive && (
                  <motion.div
                    layoutId="sidebarActive"
                    className="absolute left-0 w-1.5 h-8 bg-dseu-secondary rounded-r-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-gray-50">
        <div className="bg-dseu-light rounded-xl p-4">
          <p className="text-xs font-bold text-dseu-primary uppercase tracking-wider mb-2">Logged in as</p>
          <div className="flex items-center space-x-2">
            <span className="capitalize text-sm font-semibold text-dseu-primary">{role}</span>
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
          </div>
        </div>
      </div>
    </aside>
  );
};
