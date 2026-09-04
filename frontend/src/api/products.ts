import { Product } from "../types";
import { api, unwrap } from "./client";

export const productsApi = {
  list: (params?: Record<string, any>): Promise<Product[]> =>
    unwrap(api.get<Product[]>("/products", { params })),

  get: (id: number): Promise<Product> =>
    unwrap(api.get<Product>(`/products/${id}`)),

  getBySlug: (slug: string): Promise<Product> =>
    unwrap(api.get<Product>(`/products/slug/${slug}`)),

  create: (formData: FormData): Promise<Product> =>
    unwrap(
      api.post<Product>("/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      }),
    ),

  update: (id: number, formData: FormData): Promise<Product> =>
    unwrap(
      api.put<Product>(`/products/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      }),
    ),

  remove: (id: number): Promise<void> => unwrap(api.delete(`/products/${id}`)),
};
