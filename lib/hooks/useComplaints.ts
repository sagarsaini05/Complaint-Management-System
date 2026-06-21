import { useState, useMemo } from "react";
import { where, orderBy, QueryConstraint } from "firebase/firestore";
import { useRealtime } from "./useRealtime";
import { Complaint } from "@/types";
import { useComplaintStore } from "@/lib/store/complaintStore";

export const useComplaints = (studentId?: string) => {
  const { setComplaints, setLoading } = useComplaintStore();

  const constraints = useMemo(() => {
    const base: QueryConstraint[] = [orderBy("createdAt", "desc")];
    if (studentId) {
      base.push(where("studentId", "==", studentId));
    }
    return base;
  }, [studentId]);

  useRealtime<Complaint>("complaints", constraints, (data) => {
    setComplaints(data);
    setLoading(false);
  });
};
