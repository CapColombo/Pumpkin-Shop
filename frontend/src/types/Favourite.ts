import { Product } from "./Product";

export interface Favorite extends Product {
  productId: number;
  productName: string;
  addedAt: string;
}

export interface FavoriteResponse {
  isFavorite: boolean;
  message: string;
}
