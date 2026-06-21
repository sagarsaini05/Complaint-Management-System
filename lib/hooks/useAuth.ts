import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase/config";
import { useAuthStore } from "@/lib/store/authStore";
import { getUserData } from "@/lib/firebase/firestore";
import { User } from "@/types";

export const useAuth = () => {
  const { setUser, setLoading } = useAuthStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      // Shield staff JSON sessions from being wiped out by Firebase
      const currentUserState = useAuthStore.getState().user;
      const isStaffSession = currentUserState?.role === "faculty" || currentUserState?.role === "director";

      if (!firebaseUser && isStaffSession) {
        setLoading(false);
        return; // Preserve the Zustand staff session
      }

      setLoading(true);
      if (firebaseUser) {
        try {
          const userData = await getUserData(firebaseUser.uid);
          if (userData) {
            setUser({
              ...userData,
              emailVerified: firebaseUser.emailVerified,
            } as User);
          } else {
            setUser(null);
          }
        } catch (error) {
          console.error("Error sync user auth:", error);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [setUser, setLoading]);
};
