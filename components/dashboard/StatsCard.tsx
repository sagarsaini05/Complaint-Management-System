"use client";

import React, { useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color: string;
  delay?: number;
}

export const StatsCard: React.FC<StatsCardProps> = ({ 
  title, 
  value, 
  icon: Icon, 
  color,
  delay = 0 
}) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, value, { 
      duration: 1.5, 
      delay,
      ease: "easeOut" 
    });
    return () => controls.stop();
  }, [value, delay, count]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center space-x-4"
    >
      <div className={`p-4 rounded-xl ${color} bg-opacity-10 text-${color.split("-")[1]}-600`}>
        <Icon size={28} />
      </div>
      <div>
        <p className="text-gray-500 text-sm font-medium">{title}</p>
        <motion.h4 className="text-3xl font-bold text-dseu-primary tracking-tight">
          {rounded}
        </motion.h4>
      </div>
    </motion.div>
  );
};
