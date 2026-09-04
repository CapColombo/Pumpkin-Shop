import { Order } from "../types";
import { api, unwrap } from "./client";
import { OrderCreateRequest } from "./types";

export const ordersApi = {
  create: (data: OrderCreateRequest): Promise<Order> =>
    unwrap(api.post<Order>("/orders", data)),

  list: (): Promise<Order[]> => unwrap(api.get<Order[]>("/orders")),

  get: (id: number): Promise<Order> => unwrap(api.get<Order>(`/orders/${id}`)),

  updateStatus: (id: number, status: string): Promise<Order> =>
    unwrap(api.put<Order>(`/orders/${id}/status`, { status })),
};
