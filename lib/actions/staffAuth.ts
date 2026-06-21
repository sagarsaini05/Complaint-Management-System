"use server";

import { staffData } from "../data/staffRegistry";
import { UserRole } from "../../types/user";

export async function validateStaffMember(loginId: string, password: string) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  const cleanId = loginId.trim();
  const cleanPass = password.trim();

  // Search in faculty
  const faculty = staffData.faculty.find(
    (f) => f.id === cleanId && f.password === cleanPass
  );
  if (faculty) {
    return {
      success: true,
      user: {
        uid: faculty.id,
        name: faculty.name,
        email: faculty.email,
        role: "faculty" as UserRole,
        department: faculty.department,
        emailVerified: true
      }
    };
  }

  // Search in director
  const director = staffData.director.find(
    (d) => d.id === cleanId && d.password === cleanPass
  );
  if (director) {
    return {
      success: true,
      user: {
        uid: director.id,
        name: director.name,
        email: director.email,
        role: "director" as UserRole,
        emailVerified: true
      }
    };
  }

  return { success: false, message: "Invalid Staff ID or Password" };
}
