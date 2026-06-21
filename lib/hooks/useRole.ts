import { useAuthStore } from "@/lib/store/authStore";
import { UserRole } from "@/types";

export const useRole = () => {
  const { user } = useAuthStore();
  
  return {
    isStudent: user?.role === "student",
    isFaculty: user?.role === "faculty",
    isDirector: user?.role === "director",
    role: user?.role as UserRole | null,
    isAdmin: user?.role === "faculty" || user?.role === "director"
  };
};
