import { useEffect, useState } from "react";
import { products as localProducts } from "../data/products";
import type { Product } from "../types";

const API_URL = import.meta.env.VITE_API_URL ?? "https://racecore-api.vercel.app";

type ApiProduct = {
  id: number;
  title: string;
  description: string;
  price_cents: number;
};

let request: Promise<Product[]> | null = null;

function fetchProducts() {
  request ??= fetch(`${API_URL}/api/products`)
    .then((res) => {
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      return res.json();
    })
    .then(({ products }: { products: ApiProduct[] }) =>
      // keep the local catalog order so sections and "featured" stay stable
      localProducts.flatMap((local) => {
        const item = products.find((p) => p.id === local.id);
        if (!item) return [];
        return [{
          ...local,
          title: item.title,
          description: item.description,
          price: item.price_cents / 100,
        }];
      })
    )
    .catch((error) => {
      request = null;
      throw error;
    });

  return request;
}

export function useProducts() {
  const [products, setProducts] = useState(localProducts);

  useEffect(() => {
    fetchProducts().then(setProducts).catch(console.error);
  }, []);

  return products;
}