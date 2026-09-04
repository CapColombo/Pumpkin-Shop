import { User } from "@/types";
import { Form, message } from "antd";
import { useCallback, useState } from "react";

interface UseCabinetFormReturn {
  form: any;
  loading: boolean;
  handleSave: (values: any) => Promise<void>;
}

export const useCabinetForm = (
  user: User | null,
  updateProfile: (values: any) => Promise<{ ok: boolean; error?: string }>,
): UseCabinetFormReturn => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSave = useCallback(
    async (values: any) => {
      setLoading(true);
      try {
        const res = await updateProfile(values);
        if (res.ok) {
          message.success("Профиль обновлён");
        } else {
          message.error(res.error || "Ошибка обновления");
        }
      } catch {
        message.error("Ошибка обновления профиля");
      } finally {
        setLoading(false);
      }
    },
    [updateProfile],
  );

  return {
    form,
    loading,
    handleSave,
  };
};
