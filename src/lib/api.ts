import { cacheLife } from "next/cache";
import type { Product } from "@/types/product";

const API_BASE = "https://fakestoreapi.com";

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) {
    throw new Error(`Fake Store API ${path} failed: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

/**
 * The API has no real pagination (only `?limit`) and returns a small catalog,
 * so we fetch everything once on the server and filter/paginate on the client.
 */
export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  return getJson<Product[]>("/products");
}
