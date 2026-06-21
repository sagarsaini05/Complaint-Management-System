"use client";

import React, { ReactNode } from "react";
import { useAuth } from "@/lib/hooks/useAuth";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [isMounted, setIsMounted] = React.useState(false);
  const pathname = usePathname();
  const isDashboard = pathname.includes("/dashboard");

  // Sync Firebase Auth with Zustand
  useAuth();

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-white">
        <div className="h-1 bg-dseu-primary animate-pulse w-full fixed top-0" />
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className={`min-h-screen pt-[64px] ${isDashboard ? "bg-dseu-light" : "bg-white"}`}
        >
          {children}
        </motion.main>
      </AnimatePresence>
      {!isDashboard && <Footer />}
    </>
  );
}
