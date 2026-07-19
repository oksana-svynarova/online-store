import { request } from "@/lib/api/client";

export type Product = {
  id: string;
  title: string;
  author: string;
  description: string | null;
  imageUrl: string;
  price: string;
  stock: number;
  createdAt: string;
  updatedAt: string;
};

export function getAllProducts() {
  return request<Product[]>("/products");
}
