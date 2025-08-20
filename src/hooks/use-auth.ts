"use client";

import type { User } from "@/lib/types";

// This is a mock authentication hook.
// In a real application, this would be connected to an authentication service like Firebase Auth.
export const useAuth = (): { user: User | null } => {
  // To test different roles, change 'admin' to 'doctor'
  const user: User = {
    id: "user-1",
    name: "Usuario Admin",
    email: "admin@crece.com",
    role: "admin",
  };

  return { user };
};
