import { OrderItem } from "./OrderItem";

export interface Order {
  id: number;
  userId: number;
  status: "new" | "processing" | "shipped" | "delivered" | "cancelled";
  total: number;
  contactName?: string;
  contactPhone?: string;
  contactEmail?: string;
  deliveryAddress?: string;
  payMethod?: string;
  items: OrderItem[];
  createdAt: string;
}
