"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const PlaceholderPage = ({ title, icon: Icon, description }: { title: string, icon: any, description: string }) => (
  <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-dseu-light p-4">
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white p-8 md:p-12 rounded-3xl shadow-xl max-w-2xl w-full text-center"
    >
      <div className="inline-flex items-center justify-center p-6 bg-dseu-light rounded-full text-dseu-primary mb-8">
        <Icon size={64} />
      </div>
      <h1 className="text-4xl font-bold font-heading text-dseu-primary mb-4">{title}</h1>
      <p className="text-gray-600 text-lg leading-relaxed mb-8">{description}</p>
      <div className="p-4 bg-yellow-50 border border-yellow-100 rounded-2xl text-yellow-800 text-sm">
        <strong>Location on Map:</strong> 
        <a href="https://share.google/nweA9ie8mDQZIj3Yy">Click here</a>
      </div>
    </motion.div>
  </div>
);

export default function MapPage() {
  return <PlaceholderPage 
    title="Campus Map" 
    icon={MapPin} 
    description="DSEU has 15+ campuses located across Delhi, including Okhla, Pusa, Dwarka, and Shakarpur. We are dedicated to providing accessible excellence in skill development."
  />;
}
