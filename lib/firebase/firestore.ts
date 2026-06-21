import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  serverTimestamp,
  Timestamp,
  getDoc
} from "firebase/firestore";
import { db } from "./config";
import { Complaint, ComplaintStatus, PriorityLevel, ComplaintCategory } from "@/types";

export const addComplaint = async (data: {
  studentId: string;
  studentName: string;
  studentRollNo: string;
  title: string;
  description: string;
  category: ComplaintCategory;
  priority: PriorityLevel;
}) => {
  try {
    const complaintsRef = collection(db, "complaints");
    const docRef = await addDoc(complaintsRef, {
      ...data,
      status: "pending",
      resolvedBy: null,
      resolvedAt: null,
      facultyNote: null,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding complaint:", error);
    throw error;
  }
};

export const updateComplaintStatus = async (
  complaintId: string, 
  status: ComplaintStatus, 
  facultyId: string,
  note?: string
) => {
  try {
    const complaintRef = doc(db, "complaints", complaintId);
    await updateDoc(complaintRef, {
      status,
      resolvedBy: status === "solved" ? facultyId : null,
      resolvedAt: status === "solved" ? serverTimestamp() : null,
      facultyNote: note || null,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error updating complaint status:", error);
    throw error;
  }
};

export const deleteComplaint = async (complaintId: string) => {
  try {
    await deleteDoc(doc(db, "complaints", complaintId));
  } catch (error) {
    console.error("Error deleting complaint:", error);
    throw error;
  }
};

export const getAnnouncements = async () => {
  try {
    const q = query(collection(db, "announcements"), where("active", "==", true), orderBy("createdAt", "desc"));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching announcements:", error);
    return [];
  }
};

export const getUserData = async (uid: string) => {
  try {
    const userDoc = await getDoc(doc(db, "users", uid));
    if (userDoc.exists()) {
      return userDoc.data();
    }
    return null;
  } catch (error) {
    console.error("Error fetching user data:", error);
    throw error;
  }
};
