"use client";

import React, { useState } from "react";
import { useAuthStore } from "@/lib/store/authStore";
import { useComplaints } from "@/lib/hooks/useComplaints";
import { useComplaintStore } from "@/lib/store/complaintStore";
import { Tabs } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import { Plus, Search, Filter, Inbox, History, Users } from "lucide-react";
import { ComplaintCard } from "@/components/complaints/ComplaintCard";
import { AddComplaintModal } from "@/components/complaints/AddComplaintModal";
import { DeleteConfirmModal } from "@/components/complaints/DeleteConfirmModal";
import { deleteComplaint } from "@/lib/firebase/firestore";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

export const StudentDashboard = () => {
  const { user } = useAuthStore();
  const { complaints, isLoading } = useComplaintStore();
  const [activeTab, setActiveTab] = useState("my");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [filter, setFilter] = useState("all");

  // Fetch complaints
  useComplaints(activeTab === "all" ? undefined : user?.uid);

  const handleDelete = async () => {
    if (!deleteId) return;
    setIsDeleting(true);
    try {
      await deleteComplaint(deleteId);
      toast.success("Complaint deleted");
      setDeleteId(null);
    } catch (error: any) {
      toast.error("Failed to delete");
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredComplaints = complaints.filter((c) => {
    if (filter === "all") return true;
    return c.status === filter;
  });

  const tabs = [
    { id: "my", label: "My Complaints", icon: <Inbox size={18} /> },
    { id: "history", label: "History", icon: <History size={18} /> },
    { id: "all", label: "Global Feed", icon: <Users size={18} /> },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold font-heading text-dseu-primary">Student Portal</h1>
          <p className="text-gray-500">Welcome back, {user?.name}</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <Plus size={20} className="mr-2" />
          Add New Complaint
        </Button>
      </div>

      {/* Main UI */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-white border-b border-gray-100 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <Tabs 
            tabs={tabs} 
            activeTab={activeTab} 
            onChange={setActiveTab} 
            variant="underline" 
          />
          
          <div className="flex items-center space-x-2 bg-dseu-light p-1 rounded-lg">
            {["all", "pending", "solved"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`
                  px-3 py-1 text-xs font-bold rounded-md transition-all capitalize
                  ${filter === f ? "bg-white text-dseu-primary shadow-sm" : "text-gray-500 hover:text-dseu-primary"}
                `}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="p-6">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-20 flex flex-col items-center justify-center space-y-4"
              >
                <div className="h-10 w-10 border-4 border-dseu-primary border-t-transparent rounded-full animate-spin" />
                <p className="text-gray-400 font-medium">Syncing complaints...</p>
              </motion.div>
            ) : filteredComplaints.length > 0 ? (
              <motion.div
                key="list"
                variants={{
                  visible: { transition: { staggerChildren: 0.1 } }
                }}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 gap-4"
              >
                {filteredComplaints.map((complaint) => (
                  <ComplaintCard
                    key={complaint.id}
                    complaint={complaint}
                    showDelete={activeTab === "my" || activeTab === "history"}
                    onDelete={(id) => setDeleteId(id)}
                    showDetails={activeTab === "all"}
                  />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-20 flex flex-col items-center justify-center text-center px-4"
              >
                <div className="bg-dseu-light p-6 rounded-full text-dseu-primary mb-6">
                  <Inbox size={48} />
                </div>
                <h3 className="text-xl font-bold text-dseu-primary mb-2">No Complaints Found</h3>
                <p className="text-gray-500 max-w-xs">
                  {activeTab === "my" 
                    ? "You haven't lodged any complaints yet. Click the button above to start."
                    : "No complaints match your current filter."}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Modals */}
      <AddComplaintModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
      
      <DeleteConfirmModal 
        isOpen={!!deleteId} 
        onClose={() => setDeleteId(null)} 
        onConfirm={handleDelete}
        isLoading={isDeleting}
      />
    </div>
  );
};
