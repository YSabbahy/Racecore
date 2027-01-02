export type Category = 'gear' | 'parts' | 'superbikes';

export interface Product {
  id: number;
  title: string;
  slug: string;
  price: number;
  oldPrice?: number;
  image: string;
  images: string[];
  category: Category;
  subcategory: string;
  rating: number;
  description: string;
  stock?: number;
  trackApproved?: boolean;
  hasPhoto?: boolean;
}

export interface CartItem {
  id: number;
  qty: number;
}

export type ResolvedCartItem<P = Product> = CartItem & { product: P };

export interface NavItem {
  label: string;
  href: string;
}

export interface NavLink extends NavItem {
  dropdown?: NavItem[];
}
