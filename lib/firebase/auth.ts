import { 
  GoogleAuthProvider, 
  signInWithPopup, 
  signOut,
  sendEmailVerification,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "firebase/auth";
import { auth, db } from "./config";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { UserRole } from "@/types";

const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    
    // Check if user exists in Firestore, if not create as student
    const userDoc = await getDoc(doc(db, "users", user.uid));
    
    if (!userDoc.exists()) {
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: user.displayName || "Student",
        email: user.email,
        role: "student",
        rollNo: "N/A",
        emailVerified: user.emailVerified,
        photoURL: user.photoURL,
        createdAt: serverTimestamp(),
      });
    }
    
    return user;
  } catch (error) {
    console.error("Error signing in with Google:", error);
    throw error;
  }
};

import { useAuthStore } from "../store/authStore";

export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error(error);
  } finally {
    useAuthStore.getState().setUser(null);
    window.location.href = "/";
  }
};

export const registerStudent = async (email: string, pass: string, name: string, rollNo: string) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
    const user = userCredential.user;
    
    // Create user profile in Firestore
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      name,
      email,
      role: "student",
      rollNo,
      emailVerified: false,
      photoURL: null,
      createdAt: serverTimestamp(),
    });
    
    // Send verification email
    await sendEmailVerification(user);
    
    return user;
  } catch (error) {
    console.error("Error registering student:", error);
    throw error;
  }
};

export const loginUser = async (email: string, pass: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, pass);
    return userCredential.user;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};
