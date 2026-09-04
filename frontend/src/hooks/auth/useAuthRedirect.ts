import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AUTH_ROUTES } from "../../constants/auth";

export const useAuthRedirect = (isAuthenticated: boolean) => {
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || AUTH_ROUTES.CABINET;

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  return { from };
};
