import { useEffect, useState } from "react";
import { products as localProducts } from "../data/products";
import type { Category, Product } from "../types";
import { API_URL } from "../lib/api";

type ApiProduct = {
  id: number;
  title: string;
  description: string;
  category: Category;
  subcategory: string;
  price_cents: number;
  stock: number;
};

const PLACEHOLDER_IMAGE = `${import.meta.env.BASE_URL}placeholder-product.svg`;

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

let request: Promise<Product[]> | null = null;

export function invalidateProductsCache() {
  request = null;
}

function fetchProducts() {
  request ??= fetch(`${API_URL}/api/products`)
    .then((res) => {
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      return res.json();
    })
    .then(({ products }: { products: ApiProduct[] }) => {
      const apiById = new Map(products.map((p) => [p.id, p]));
      const localIds = new Set(localProducts.map((p) => p.id));

      // Keep local catalog order first so curated sections stay stable.
      const merged: Product[] = localProducts.flatMap((local) => {
        const item = apiById.get(local.id);
        if (!item) return [];
        const livePrice = item.price_cents / 100;
        return [{
          ...local,
          title: item.title,
          description: item.description,
          category: item.category ?? local.category,
          subcategory: item.subcategory ?? local.subcategory,
          price: livePrice,
          oldPrice: local.oldPrice && local.oldPrice > livePrice ? local.oldPrice : undefined,
          stock: item.stock,
          hasPhoto: true,
        }];
      });

      // Include any API products missing from the local asset list (e.g. items 18, 21-40 or admin-created products).
      for (const item of products) {
        if (localIds.has(item.id)) continue;
        merged.push({
          id: item.id,
          title: item.title,
          description: item.description,
          category: item.category,
          subcategory: item.subcategory,
          price: item.price_cents / 100,
          stock: item.stock,
          rating: 0,
          image: PLACEHOLDER_IMAGE,
          images: [PLACEHOLDER_IMAGE],
          slug: `${slugify(item.title)}-${item.id}`,
          hasPhoto: false,
        });
      }

      return merged;
    })
    .catch((error) => {
      request = null;
      throw error;
    });

  return request;
}

export function useProducts() {
  const [products, setProducts] = useState(localProducts);

  useEffect(() => {
    let active = true;
    fetchProducts()
      .then((data) => {
        if (active) setProducts(data);
      })
      .catch(console.error);
    return () => {
      active = false;
    };
  }, []);

  return products;
}