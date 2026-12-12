export type CategorySlug =
  | "lustres"
  | "suspensions"
  | "appliques-murales"
  | "lampes-lampadaires";

export type Room =
  | "Salon"
  | "Salle à manger"
  | "Chambre"
  | "Cuisine"
  | "Bureau"
  | "Extérieur"
  | "Hôtellerie";

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  href: string;
  title: string;
  intro: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  oldPrice?: number;
  subtitle: string;
  description: string;
  category: CategorySlug;
  image: string;
  gallery: string[];
  rating: number;
  reviews: number;
  sku: string;
  finishes: string[];
  defaultFinish: string;
  material: string;
  rooms: Room[];
  dimensions: string;
  lightSource: string;
  stock: number;
  featured?: boolean;
  isNew?: boolean;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  subtitle: string;
  finish: string;
  quantity: number;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}

export interface StoredOrder {
  reference: string;
  date: string;
  total: number;
  itemCount: number;
  customerName: string;
}
