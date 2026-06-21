"use client";

import React from "react";

interface AvatarProps {
  name?: string;
  src?: string | null;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ 
  name = "User", 
  src, 
  size = "md",
  className = ""
}) => {
  const sizeClasses = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-14 w-14 text-lg",
    xl: "h-20 w-20 text-2xl",
  };

  const getInitials = (n: string) => {
    return n
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`rounded-full object-cover shadow-sm ${sizeClasses[size]} ${className}`}
      />
    );
  }

  return (
    <div
      className={`
        flex items-center justify-center rounded-full bg-dseu-primary text-white font-bold
        ${sizeClasses[size]} ${className}
      `}
    >
      {getInitials(name)}
    </div>
  );
};
