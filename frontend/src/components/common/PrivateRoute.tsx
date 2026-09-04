import React from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

interface PrivateRouteProps {
  requiredRole?: "admin" | "user";
  redirectTo?: string;
}

export const PrivateRoute: React.FC<PrivateRouteProps> = ({
  requiredRole,
  redirectTo = "/login",
}) => {
  const location = useLocation();
  const { user, isAuthenticated } = useAuthStore((state) => ({
    user: state.user,
    isAuthenticated: !!state.user,
  }));

  if (!isAuthenticated) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  if (requiredRole === "admin" && user?.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  if (requiredRole === "user" && !user?.role) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};
