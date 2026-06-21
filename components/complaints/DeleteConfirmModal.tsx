"use client";

import React from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { AlertTriangle } from "lucide-react";

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  isLoading
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Complaint"
      size="sm"
    >
      <div className="flex flex-col items-center text-center p-2">
        <div className="w-16 h-16 bg-red-50 text-dseu-danger rounded-full flex items-center justify-center mb-6">
          <AlertTriangle size={32} />
        </div>
        
        <h3 className="text-xl font-bold text-dseu-primary mb-2">Are you sure?</h3>
        <p className="text-gray-500 mb-8 leading-relaxed">
          This action cannot be undone. This will permanently delete your complaint 
          from the university system.
        </p>

        <div className="flex w-full space-x-4">
          <Button 
            variant="ghost" 
            fullWidth 
            onClick={onClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button 
            variant="danger" 
            fullWidth 
            onClick={onConfirm}
            isLoading={isLoading}
          >
            Delete
          </Button>
        </div>
      </div>
    </Modal>
  );
};
