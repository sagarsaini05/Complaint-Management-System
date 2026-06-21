"use client";

import React from "react";
import { AnnouncementBanner } from "@/components/home/AnnouncementBanner";
import { FacultySection } from "@/components/home/FacultySection";
import { PartnersSection } from "@/components/home/PartnersSection";
import { motion } from "framer-motion";
import { GraduationCap, ArrowRight, ShieldCheck, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center bg-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#1B3A6B_1px,transparent_1px)] [background-size:40px_40px]"></div>
        </div>

        <div className="container mx-auto px-4 z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-dseu-light text-dseu-primary text-sm font-bold mb-6">
              <span className="flex h-2 w-2 rounded-full bg-dseu-secondary"></span>
              <span>Official Grievance Portal</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold font-heading text-dseu-primary leading-tight mb-6">
              Rajokari Campus concern, <br />
              <span className="text-dseu-secondary">Resolving concerns.</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-xl leading-relaxed">
              DSEU Rajokari Campus is dedicated to your success. Our digital grievance portal 
              ensures your concerns are addressed with the priority they deserve.
            </p>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <Link href="/login">
                <Button size="lg" className="group">
                  Lodge a Complaint
                  <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg">Learn More</Button>
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 pt-12 border-t border-gray-100">
              <div>
                <p className="text-3xl font-bold text-dseu-primary">100%</p>
                <p className="text-sm text-gray-500">Transparent</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-dseu-primary">24/7</p>
                <p className="text-sm text-gray-500">Accessible</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-dseu-primary">Digital</p>
                <p className="text-sm text-gray-500">Workflow</p>
              </div>
            </div>
          </motion.div>

          {/* Hero Illustration Placeholder / Icon Grid */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="hidden lg:grid grid-cols-2 gap-6"
          >
            <div className="space-y-6">
              <div className="h-64 bg-dseu-primary rounded-3xl p-8 flex flex-col justify-end text-white shadow-2xl transform hover:-rotate-2 transition-transform cursor-default">
                <ShieldCheck size={48} className="mb-4 text-dseu-secondary" />
                <h3 className="text-2xl font-bold font-heading">Secure</h3>
                <p className="text-blue-100 text-sm opacity-80 mt-2">Verified identity & encrypted data storage</p>
              </div>
              <div className="h-48 bg-dseu-light rounded-3xl p-8 flex flex-col justify-end text-dseu-primary border border-dseu-primary/10 shadow-xl transform hover:rotate-2 transition-transform cursor-default">
                <Clock size={48} className="mb-4 text-dseu-accent" />
                <h3 className="text-xl font-bold font-heading">Quick Response</h3>
                <p className="text-gray-500 text-sm mt-2">Real-time status tracking updates</p>
              </div>
            </div>
            <div className="space-y-6 mt-12">
              <div className="h-48 bg-dseu-secondary rounded-3xl p-8 flex flex-col justify-end text-dseu-primary shadow-xl transform hover:rotate-2 transition-transform cursor-default">
                <Users size={48} className="mb-4 text-white" />
                <h3 className="text-xl font-bold font-heading">Role Based</h3>
                <p className="text-dseu-primary/70 text-sm mt-2">Dedicated portals for students & staff</p>
              </div>
              <div className="h-64 bg-white rounded-3xl p-8 flex flex-col justify-end text-dseu-primary border-4 border-dseu-primary shadow-2xl transform hover:-rotate-2 transition-transform cursor-default">
                <GraduationCap size={48} className="mb-4 text-dseu-primary" />
                <h3 className="text-2xl font-bold font-heading">DSEU Pride</h3>
                <p className="text-gray-500 text-sm mt-2">Built for the Delhi Skill ecosystem</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Announcements */}
      <AnnouncementBanner />

      {/* Faculty */}
      <FacultySection />


      {/* Partners */}
      <PartnersSection />
    </div>
  );
}
