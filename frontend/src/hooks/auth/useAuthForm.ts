import { useCallback, useState } from "react";
import { AUTH_MESSAGES } from "../../constants/auth";

interface UseAuthFormProps<T> {
  submitAction: (values: T) => Promise<{ ok: boolean; error?: string }>;
  onSuccess: () => void;
}

export const useAuthForm = <T>({
  submitAction,
  onSuccess,
}: UseAuthFormProps<T>) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = useCallback(
    async (values: T) => {
      setError("");
      setLoading(true);

      try {
        const result = await submitAction(values);
        if (result.ok) {
          onSuccess();
        } else {
          setError(result.error || AUTH_MESSAGES.LOGIN_ERROR);
        }
      } catch {
        setError(AUTH_MESSAGES.LOGIN_ERROR);
      } finally {
        setLoading(false);
      }
    },
    [submitAction, onSuccess],
  );

  return {
    loading,
    error,
    setError,
    handleSubmit,
  };
};
