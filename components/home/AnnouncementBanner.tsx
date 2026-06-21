"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Megaphone } from "lucide-react";

const SAMPLE_ANNOUNCEMENTS = [
  "🎓 Admissions Open 2026-27 — Apply Now!",
  "📢 Last Teaching Day of the Spring Session is Extended to 20th of April",
  "🛠 Placrment Session is Started",
  "📅 Annual Cultural Fest — 31th March 2025",
  "📝 Mid-term Examination Result Released Soon",
];

export const AnnouncementBanner = () => {
  const [isHovered, setIsHovered] = useState(false);

  // Duplicate the list for a seamless marquee effect
  const displayAnnouncements = [...SAMPLE_ANNOUNCEMENTS, ...SAMPLE_ANNOUNCEMENTS];

  return (
    <div className="bg-dseu-primary text-white py-3 overflow-hidden border-b border-dseu-secondary/20 relative cursor-pointer group">
      <div className="flex items-center absolute left-0 top-0 bottom-0 px-4 bg-dseu-primary z-10 shadow-[5px_0_15px_rgba(0,0,0,0.3)]">
        <Megaphone size={18} className="text-dseu-secondary animate-pulse" />
        <span className="ml-2 font-bold text-sm uppercase tracking-wider hidden md:inline">Latest:</span>
      </div>

      <motion.div
        className="flex space-x-12 whitespace-nowrap pl-[120px]"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ 
          repeat: Infinity, 
          duration: 30, 
          ease: "linear" 
        }}
        style={{ animationPlayState: isHovered ? "paused" : "running" }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {displayAnnouncements.map((text, index) => (
          <span key={index} className="text-sm font-medium hover:text-dseu-secondary transition-colors">
            {text}
          </span>
        ))}
      </motion.div>
    </div>
  );
};
