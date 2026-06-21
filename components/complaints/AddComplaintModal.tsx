"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { complaintSchema, ComplaintFormValues } from "@/lib/validators/complaintSchema";
import { addComplaint } from "@/lib/firebase/firestore";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { toast } from "react-hot-toast";
import { CATEGORIES } from "@/lib/utils/constants";
import { useAuthStore } from "@/lib/store/authStore";

interface AddComplaintModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddComplaintModal: React.FC<AddComplaintModalProps> = ({ isOpen, onClose }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuthStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ComplaintFormValues>({
    resolver: zodResolver(complaintSchema),
    defaultValues: {
      priority: "medium",
    }
  });

  const onSubmit = async (data: ComplaintFormValues) => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      await addComplaint({
        studentId: user.uid,
        studentName: user.name,
        studentRollNo: user.rollNo || "N/A",
        title: data.title,
        description: data.description,
        category: data.category,
        priority: data.priority,
      });
      
      toast.success("Complaint submitted successfully!");
      reset();
      onClose();
    } catch (error: any) {
      toast.error(error.message || "Failed to submit complaint");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New Complaint"
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Input
          label="Complaint Title"
          placeholder="e.g., Broken fan in R-101"
          {...register("title")}
          error={errors.title?.message}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-dseu-dark">Category</label>
            <select
              {...register("category")}
              className={`
                w-full h-10 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm
                focus:outline-none focus:ring-2 focus:ring-dseu-primary focus:border-transparent
                ${errors.category ? "border-dseu-danger focus:ring-dseu-danger" : ""}
              `}
            >
              <option value="">Select Category</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && <p className="text-xs text-dseu-danger">{errors.category.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-dseu-dark">Priority</label>
            <div className="flex space-x-4 h-10 items-center">
              {["low", "medium", "high"].map((p) => (
                <label key={p} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    value={p}
                    {...register("priority")}
                    className="text-dseu-primary focus:ring-dseu-primary"
                  />
                  <span className="text-sm capitalize">{p}</span>
                </label>
              ))}
            </div>
            {errors.priority && <p className="text-xs text-dseu-danger">{errors.priority.message}</p>}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-medium text-dseu-dark">Detailed Description</label>
          <textarea
            {...register("description")}
            placeholder="Please provide details about the issue..."
            rows={4}
            className={`
              w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm
              focus:outline-none focus:ring-2 focus:ring-dseu-primary focus:border-transparent
              ${errors.description ? "border-dseu-danger focus:ring-dseu-danger" : ""}
            `}
          />
          {errors.description && <p className="text-xs text-dseu-danger">{errors.description.message}</p>}
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <Button variant="ghost" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isLoading}>
            Submit Complaint
          </Button>
        </div>
      </form>
    </Modal>
  );
};
