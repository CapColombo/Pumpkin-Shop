import { AuthForm } from "../components/auth";
import { AUTH_MESSAGES, AUTH_ROUTES } from "../constants/auth";
import { useAuthForm } from "../hooks/auth/useAuthForm";
import { useAuthRedirect } from "../hooks/auth/useAuthRedirect";
import { useAuthStore } from "../store/authStore";

export default function RegisterPage() {
  const { register, isAuthenticated } = useAuthStore();

  useAuthRedirect(isAuthenticated);

  const { loading, error, handleSubmit } = useAuthForm({
    submitAction: register,
    onSuccess: () => {},
  });

  return (
    <AuthForm
      type="register"
      loading={loading}
      error={error}
      onSubmit={handleSubmit}
      redirectLink={AUTH_ROUTES.LOGIN}
      redirectText={AUTH_MESSAGES.HAS_ACCOUNT}
      redirectLabel={AUTH_MESSAGES.LOGIN_LINK}
    />
  );
}
