"use client";

import React, { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, fullWidth = true, className = "", ...props }, ref) => {
    const widthStyle = fullWidth ? "w-full" : "";
    
    return (
      <div className={`${widthStyle} space-y-1.5`}>
        {label && (
          <label className="text-sm font-medium text-dseu-dark block">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`
            flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm 
            placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-dseu-primary focus:border-transparent
            disabled:cursor-not-allowed disabled:opacity-50 transition-all
            ${error ? "border-dseu-danger focus:ring-dseu-danger" : ""}
            ${className}
          `}
          {...props}
        />
        {error && <p className="text-xs font-medium text-dseu-danger">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
