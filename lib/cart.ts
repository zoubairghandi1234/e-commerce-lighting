import { products } from "@/data/products";
import type { CartItem, CartTotals, Product } from "@/types/catalog";

export const CART_STORAGE_KEY = "coral-bay-cart-v1";
export const WISHLIST_STORAGE_KEY = "coral-bay-wishlist-v1";
export const RECENT_STORAGE_KEY = "coral-bay-recent-v1";
export const ORDER_STORAGE_KEY = "coral-bay-last-order-v1";

export const PROMO_CODE = "CORAL10";
export const PROMO_RATE = 0.1;

export function normalizePromo(code: string): string | null {
  const normalized = code.trim().toUpperCase();
  return normalized === PROMO_CODE ? normalized : null;
}

export function cartItemFromProduct(
  product: Product,
  quantity = 1,
  finish = product.defaultFinish,
): CartItem {
  return {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    price: product.price,
    image: product.image,
    subtitle: product.subtitle,
    finish,
    quantity,
  };
}

const seedSlugs = [
  "suspension-sculpturale-laiton",
  "applique-murale-albatre",
  "lampe-a-poser-travertin",
];

export function createSeedCart(): CartItem[] {
  return seedSlugs.flatMap((slug) => {
    const product = products.find((candidate) => candidate.slug === slug);
    return product ? [cartItemFromProduct(product, 1)] : [];
  });
}

export function addCartItem(
  items: CartItem[],
  nextItem: CartItem,
): CartItem[] {
  const existingIndex = items.findIndex(
    (item) =>
      item.productId === nextItem.productId && item.finish === nextItem.finish,
  );

  if (existingIndex === -1) {
    return [...items, { ...nextItem, quantity: Math.min(nextItem.quantity, 99) }];
  }

  return items.map((item, index) =>
    index === existingIndex
      ? {
          ...item,
          quantity: Math.min(item.quantity + nextItem.quantity, 99),
        }
      : item,
  );
}

export function computeTotals(
  items: CartItem[],
  promo: string | null,
): CartTotals {
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const discount =
    promo === PROMO_CODE ? Math.round(subtotal * PROMO_RATE) : 0;
  const shipping = 0;

  return {
    itemCount,
    subtotal,
    discount,
    shipping,
    total: subtotal - discount + shipping,
  };
}
