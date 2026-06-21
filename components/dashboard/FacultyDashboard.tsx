"use client";

import React, { useState } from "react";
import { useAuthStore } from "@/lib/store/authStore";
import { useComplaints } from "@/lib/hooks/useComplaints";
import { useComplaintStore } from "@/lib/store/complaintStore";
import { Button } from "@/components/ui/Button";
import { CheckCircle, Clock, Filter, Search, MessageSquare } from "lucide-react";
import { ComplaintCard } from "@/components/complaints/ComplaintCard";
import { updateComplaintStatus } from "@/lib/firebase/firestore";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import { StatsCard } from "./StatsCard";

export const FacultyDashboard = () => {
  const { user } = useAuthStore();
  const { complaints, isLoading } = useComplaintStore();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // Fetch all complaints (real-time)
  useComplaints();

  const handleStatusUpdate = async (id: string, status: "solved" | "pending") => {
    if (!user) return;
    try {
      const note = status === "solved" ? prompt("Add a resolution note (optional):") || "" : "";
      await updateComplaintStatus(id, status, user.uid, note);
      toast.success(`Complaint marked as ${status}`);
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const filteredComplaints = complaints.filter((c) => {
    const matchesFilter = filter === "all" || c.status === filter;
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) || 
                          c.studentName.toLowerCase().includes(search.toLowerCase()) ||
                          (c.studentRollNo?.toLowerCase() || "").includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: complaints.length,
    pending: complaints.filter(c => c.status === "pending").length,
    resolved: complaints.filter(c => c.status === "solved").length,
  };

  return (
    <div className="space-y-8">
      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard title="Total Complaints" value={stats.total} icon={MessageSquare} color="bg-blue-500" />
        <StatsCard title="Pending" value={stats.pending} icon={Clock} color="bg-yellow-500" delay={0.1} />
        <StatsCard title="Resolved" value={stats.resolved} icon={CheckCircle} color="bg-green-500" delay={0.2} />
      </div>

      {/* Main UI */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-xl font-bold font-heading text-dseu-primary">Resolver Portal</h2>
            
            <div className="flex items-center space-x-2 bg-dseu-light p-1 rounded-lg">
              {["all", "pending", "solved"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`
                    px-4 py-1.5 text-xs font-bold rounded-md transition-all capitalize
                    ${filter === f ? "bg-white text-dseu-primary shadow-sm" : "text-gray-500 hover:text-dseu-primary"}
                  `}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by student name, roll no, or title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-dseu-light border-none rounded-xl text-sm focus:ring-2 focus:ring-dseu-primary"
            />
          </div>
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <div className="py-20 flex justify-center">
                <div className="h-10 w-10 border-4 border-dseu-primary border-t-transparent rounded-full animate-spin" />
              </div>
            ) : filteredComplaints.length > 0 ? (
              <div className="space-y-4">
                {filteredComplaints.map((complaint) => (
                  <div key={complaint.id} className="relative group">
                    <ComplaintCard complaint={complaint} showDetails />
                    <div className="absolute top-4 right-14 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
                      <Button 
                        size="sm" 
                        variant={complaint.status === "solved" ? "outline" : "primary"}
                        onClick={() => handleStatusUpdate(complaint.id, complaint.status === "solved" ? "pending" : "solved")}
                        className={complaint.status === "solved" ? "border-yellow-500 text-yellow-600 hover:bg-yellow-50" : "bg-green-600 hover:bg-green-700"}
                      >
                        {complaint.status === "solved" ? "Re-open" : "Resolve"}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-20 text-center">
                <p className="text-gray-400">No complaints found matching your criteria.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
