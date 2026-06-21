"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Menu, X, LogOut, LayoutDashboard } from "lucide-react";
import { useAuthStore } from "@/lib/store/authStore";
import { logout } from "@/lib/firebase/auth";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { user } = useAuthStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "/about" },
    { name: "Contact Us", href: "/contact" },
    { name: "Locations", href: "/locations" },
    { name: "Academic", href: "/academic" },
  ];

  const getDashboardHref = () => {
    if (!user || !user.role) return "/login";
    return `/${user.role}/dashboard`;
  };

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "bg-white shadow-md py-2" : "bg-white py-4"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 group">
          <GraduationCap className="text-dseu-primary group-hover:text-dseu-secondary transition-colors" size={32} />
          <span className="text-2xl font-bold font-heading text-dseu-primary tracking-tight">DSEU Rajokari</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-dseu-secondary ${
                pathname === link.href ? "text-dseu-secondary" : "text-dseu-primary"
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          {user ? (
            <div className="flex items-center space-x-4 pl-4 border-l border-gray-200">
              <Link href={getDashboardHref()} className="flex items-center space-x-2 text-dseu-primary hover:text-dseu-secondary transition-colors">
                <Avatar name={user?.name || "User"} src={user?.photoURL} size="sm" />
                <span className="text-sm font-semibold">{(user?.name || "User").split(" ")[0]}</span>
              </Link>
              <Button variant="outline" size="sm" onClick={() => logout()}>
                <LogOut size={16} className="mr-2" />
                Logout
              </Button>
            </div>
          ) : (
            <Link href="/login">
              <Button size="sm">Get Started</Button>
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-dseu-primary hover:bg-dseu-light rounded-md"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col p-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-dseu-primary px-2 py-1"
                >
                  {link.name}
                </Link>
              ))}
              <hr />
              {user ? (
                <>
                  <Link
                    href={getDashboardHref()}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center space-x-2 text-lg font-medium text-dseu-primary px-2 py-1"
                  >
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    className="flex items-center space-x-2 text-lg font-medium text-dseu-danger px-2 py-1 text-left"
                  >
                    <LogOut size={20} />
                    <span>Logout</span>
                  </button>
                </>
              ) : (
                <Link href="/login" onClick={() => setIsOpen(false)}>
                  <Button fullWidth>Login to Portal</Button>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
