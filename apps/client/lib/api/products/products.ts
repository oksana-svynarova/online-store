import { request } from "@/lib/api/client";

export type Product = {
  id: string;
  title: string;
  author: string;
  description: string | null;
  imageUrl: string;
  price: number;
  stock: number;
  createdAt: string;
  updatedAt: string;
};

export function getAllProducts() {
  return request<Product[]>("/products");
}

export async function getOneProduct(
  id: string,
): Promise<Product | null> {
  try {
    return await request<Product>(`/products/${id}`);
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "HTTP 404"
    ) {
      return null;
    }
    throw error;
  }
}
