import { Timestamp } from "firebase/firestore";

export type ComplaintCategory = "Infrastructure" | "Faculty" | "Hostel" | "Library" | "Canteen" | "Other";
export type PriorityLevel = "low" | "medium" | "high";
export type ComplaintStatus = "pending" | "solved";

export interface Complaint {
  id: string;
  studentId: string;
  studentName: string;
  studentRollNo: string;
  title: string;
  description: string;
  category: ComplaintCategory;
  priority: PriorityLevel;
  status: ComplaintStatus;
  resolvedBy: string | null;
  resolvedAt: Timestamp | null;
  facultyNote: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Announcement {
  id: string;
  text: string;
  active: boolean;
  createdAt: Timestamp;
}
