import { ShopSettings } from "../types/Settings";
import { api, unwrap } from "./client";

export interface UploadLogoResponse {
  url: string;
}

export const settingsApi = {
  getSettings: (): Promise<ShopSettings> =>
    unwrap(api.get<ShopSettings>("/settings")),

  updateSettings: (data: ShopSettings): Promise<ShopSettings> =>
    unwrap(api.put<ShopSettings>("/settings", data)),

  uploadLogo: (formData: FormData): Promise<UploadLogoResponse> =>
    unwrap(
      api.post<UploadLogoResponse>("/settings/upload-logo", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      }),
    ),

  deleteLogo: (imageUrl: string): Promise<void> =>
    unwrap(api.delete("/settings/delete-logo", { data: { imageUrl } })),
};
