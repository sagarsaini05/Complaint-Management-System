import { format } from "date-fns";
import { Timestamp } from "firebase/firestore";

export const formatDate = (date: Timestamp | Date | number | null | undefined) => {
  if (!date) return "N/A";
  
  let d: Date;
  if (date instanceof Timestamp) {
    d = date.toDate();
  } else if (typeof date === "number") {
    d = new Date(date);
  } else {
    d = date;
  }
  
  return format(d, "MMM dd, yyyy");
};

export const formatDateTime = (date: Timestamp | Date | number | null | undefined) => {
  if (!date) return "N/A";
  
  let d: Date;
  if (date instanceof Timestamp) {
    d = date.toDate();
  } else if (typeof date === "number") {
    d = new Date(date);
  } else {
    d = date;
  }
  
  return format(d, "MMM dd, yyyy hh:mm a");
};
