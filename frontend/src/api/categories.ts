import { Category } from "../types";
import { api, unwrap } from "./client";

export const categoriesApi = {
  list: (): Promise<Category[]> => unwrap(api.get<Category[]>("/categories")),

  create: (data: { name: string; slug: string }): Promise<Category> =>
    unwrap(api.post<Category>("/categories", data)),

  update: (
    id: number,
    data: { name: string; slug: string },
  ): Promise<Category> => unwrap(api.put<Category>(`/categories/${id}`, data)),

  remove: (id: number): Promise<void> =>
    unwrap(api.delete(`/categories/${id}`)),
};
