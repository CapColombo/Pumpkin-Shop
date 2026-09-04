import { AuthForm } from "../components/auth";
import { AUTH_MESSAGES, AUTH_ROUTES } from "../constants/auth";
import { useAuthForm } from "../hooks/auth/useAuthForm";
import { useAuthRedirect } from "../hooks/auth/useAuthRedirect";
import { useAuthStore } from "../store/authStore";

export default function LoginPage() {
  const { login, isAuthenticated } = useAuthStore();

  useAuthRedirect(isAuthenticated);

  const { loading, error, handleSubmit } = useAuthForm({
    submitAction: login,
    onSuccess: () => {},
  });

  return (
    <AuthForm
      type="login"
      loading={loading}
      error={error}
      onSubmit={handleSubmit}
      redirectLink={AUTH_ROUTES.REGISTER}
      redirectText={AUTH_MESSAGES.NO_ACCOUNT}
      redirectLabel={AUTH_MESSAGES.REGISTER_LINK}
    />
  );
}
