export interface User {
  id: number;
  email: string;
  role: "admin" | "user";
  name: string;
  phone: string;
  address: string;
  favorites: number[];
}
