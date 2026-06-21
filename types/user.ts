import { Timestamp } from "firebase/firestore";

export type UserRole = "student" | "faculty" | "director";

export interface User {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  emailVerified: boolean;
  rollNo?: string;        // students only
  department?: string;    // faculty only
  photoURL: string | null;
  createdAt: Timestamp;
}
