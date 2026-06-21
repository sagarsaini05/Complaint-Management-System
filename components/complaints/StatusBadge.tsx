"use client";

import React from "react";
import { ComplaintStatus } from "@/types";
import { CheckCircle2, Clock } from "lucide-react";

interface StatusBadgeProps {
  status: ComplaintStatus;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const config = {
    pending: {
      label: "Pending",
      color: "bg-yellow-100 text-yellow-800 border-yellow-200",
      icon: <Clock size={14} className="mr-1.5" />,
    },
    solved: {
      label: "Solved",
      color: "bg-green-100 text-green-800 border-green-200",
      icon: <CheckCircle2 size={14} className="mr-1.5" />,
    },
  };

  const { label, color, icon } = config[status];

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${color}`}>
      {icon}
      {label}
    </span>
  );
};
