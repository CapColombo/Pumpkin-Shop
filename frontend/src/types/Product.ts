export interface Product {
  id: number;
  categoryId: number;
  name: string;
  slug: string;
  price: number;
  oldPrice: number | null;
  images: string[];
  description: string;
  quantity: number;
  inStock: boolean;
  novelty: boolean;
  popular: boolean;
  createdAt: string;
}
