import { create } from "zustand";
import { Complaint } from "@/types";

interface ComplaintState {
  complaints: Complaint[];
  setComplaints: (complaints: Complaint[]) => void;
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

export const useComplaintStore = create<ComplaintState>((set) => ({
  complaints: [],
  setComplaints: (complaints) => set({ complaints }),
  isLoading: true,
  setLoading: (isLoading) => set({ isLoading }),
}));
