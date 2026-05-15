import { Navigate } from "react-router-dom";
import { useAuthContext } from "@/context/AuthContext";
import type { ReactNode } from "react";

export const PublicRoute = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated } = useAuthContext();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};