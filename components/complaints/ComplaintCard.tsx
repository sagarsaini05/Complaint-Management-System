"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Complaint } from "@/types";
import { StatusBadge } from "./StatusBadge";
import { formatDate } from "@/lib/utils/formatDate";
import { Trash2, ChevronDown, ChevronUp, User, Tag, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ComplaintCardProps {
  complaint: Complaint;
  showDelete?: boolean;
  onDelete?: (id: string) => void;
  showDetails?: boolean;
}

export const ComplaintCard: React.FC<ComplaintCardProps> = ({ 
  complaint, 
  showDelete = false, 
  onDelete,
  showDetails = false
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const priorityColors = {
    low: "bg-blue-50 text-blue-700 border-blue-100",
    medium: "bg-orange-50 text-orange-700 border-orange-100",
    high: "bg-red-50 text-red-700 border-red-100",
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={`
        bg-white rounded-xl border-l-4 p-5 shadow-sm hover:shadow-md transition-shadow
        ${complaint.status === "solved" ? "border-l-dseu-success" : "border-l-dseu-warning"}
      `}
    >
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2 items-center">
            <StatusBadge status={complaint.status} />
            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${priorityColors[complaint.priority]}`}>
              {complaint.priority} Priority
            </span>
            <span className="flex items-center text-xs text-gray-500 font-medium">
              <Tag size={12} className="mr-1" />
              {complaint.category}
            </span>
          </div>
          
          <h3 className="text-lg font-bold text-dseu-primary leading-tight">
            {complaint.title}
          </h3>
          
          <p className="text-gray-600 text-sm line-clamp-2">
            {complaint.description}
          </p>
          
          <div className="flex items-center text-xs text-gray-400 font-medium pt-2">
            <span className="mr-4">Submitted: {formatDate(complaint.createdAt)}</span>
            {showDetails && (
              <span className="flex items-center">
                <User size={12} className="mr-1" />
                {complaint.studentName} ({complaint.studentRollNo})
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col space-y-2">
          {showDelete && complaint.status === "pending" && (
            <button
              onClick={() => onDelete?.(complaint.id)}
              className="p-2 text-gray-400 hover:text-dseu-danger hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 size={18} />
            </button>
          )}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 text-gray-400 hover:text-dseu-primary hover:bg-dseu-light rounded-lg transition-colors"
          >
            {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-6 pt-6 border-t border-gray-100 space-y-4">
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center">
                  <AlertCircle size={14} className="mr-1" /> Full Description
                </h4>
                <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                  {complaint.description}
                </p>
              </div>

              {complaint.status === "solved" && complaint.facultyNote && (
                <div className="bg-green-50 rounded-lg p-4 border border-green-100">
                  <h4 className="text-xs font-bold text-dseu-success uppercase tracking-widest mb-2">
                    Response from Department
                  </h4>
                  <p className="text-sm text-green-800 italic">
                    &quot;{complaint.facultyNote}&quot;
                  </p>
                  <p className="text-[10px] text-green-600 mt-2 font-medium">
                    Resolved at: {formatDate(complaint.resolvedAt)}
                  </p>
                </div>
              )}
              
              {!complaint.resolvedAt && complaint.status === "solved" && (
                <p className="text-xs text-gray-400 italic">Resolved by administrator.</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
