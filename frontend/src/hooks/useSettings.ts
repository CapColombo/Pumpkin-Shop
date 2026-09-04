import { DEFAULT_SETTINGS } from "@/constants/settings";
import { useCallback, useEffect, useState } from "react";
import { settingsApi } from "../api/settings";
import { ShopSettings } from "../types/Settings";

interface UseSettingsReturn {
  settings: ShopSettings;
  loading: boolean;
  error: string | null;
}

export const useSettings = (): UseSettingsReturn => {
  const [settings, setSettings] = useState<ShopSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadSettings = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await settingsApi.getSettings();
      setSettings(data);
    } catch {
      setError("Ошибка загрузки настроек");
      setSettings(DEFAULT_SETTINGS);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  return {
    settings,
    loading,
    error,
  };
};
