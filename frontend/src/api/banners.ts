import { Banner } from "../types";
import { api, unwrap } from "./client";

export const bannersApi = {
  list: (): Promise<Banner[]> => unwrap(api.get<Banner[]>("/banners")),

  create: (formData: FormData): Promise<Banner> =>
    unwrap(
      api.post<Banner>("/banners", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      }),
    ),

  update: (id: number, formData: FormData): Promise<Banner> =>
    unwrap(
      api.put<Banner>(`/banners/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      }),
    ),

  remove: (id: number): Promise<void> => unwrap(api.delete(`/banners/${id}`)),
};
