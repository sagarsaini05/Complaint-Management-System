"use client";

import React from "react";
import { motion } from "framer-motion";

interface LoaderProps {
  size?: "sm" | "md" | "lg" | "xl";
  color?: string;
  fullPage?: boolean;
}

export const Loader: React.FC<LoaderProps> = ({ 
  size = "md", 
  color = "border-dseu-primary", 
  fullPage = false 
}) => {
  const sizeClasses = {
    sm: "h-4 w-4 border-2",
    md: "h-8 w-8 border-3",
    lg: "h-12 w-12 border-4",
    xl: "h-16 w-16 border-4",
  };

  const loaderContent = (
    <div className="flex flex-col items-center justify-center space-y-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className={`${sizeClasses[size]} rounded-full border-t-transparent ${color}`}
      />
      {fullPage && (
        <p className="text-dseu-primary font-medium animate-pulse">Loading DSEU Portal...</p>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-80">
        {loaderContent}
      </div>
    );
  }

  return loaderContent;
};
