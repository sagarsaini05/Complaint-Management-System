"use client";

import React from "react";
import { motion } from "framer-motion";

interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
  variant?: "pill" | "underline";
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  className = "",
  variant = "pill",
}) => {
  return (
    <div className={`flex space-x-2 ${className}`}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`
              relative flex items-center space-x-2 px-4 py-2 text-sm font-medium transition-colors
              ${isActive ? "text-dseu-primary" : "text-gray-500 hover:text-gray-700"}
              ${variant === "pill" && isActive ? "bg-dseu-light rounded-lg" : ""}
            `}
          >
            {tab.icon && <span>{tab.icon}</span>}
            <span>{tab.label}</span>
            
            {variant === "underline" && isActive && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-dseu-primary"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}

            {variant === "pill" && isActive && (
              <motion.div
                layoutId="activePill"
                className="absolute inset-0 z-[-1] bg-dseu-light rounded-lg"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};
