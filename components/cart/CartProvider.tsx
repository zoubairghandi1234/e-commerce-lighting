"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  CART_STORAGE_KEY,
  addCartItem,
  cartItemFromProduct,
  computeTotals,
  createSeedCart,
  normalizePromo,
} from "@/lib/cart";
import type { CartItem, CartTotals, Product } from "@/types/catalog";

interface CartContextValue {
  items: CartItem[];
  totals: CartTotals;
  promo: string | null;
  isOpen: boolean;
  ready: boolean;
  addItem: (product: Product, quantity?: number, finish?: string) => void;
  removeItem: (productId: string, finish: string) => void;
  updateQuantity: (
    productId: string,
    finish: string,
    quantity: number,
  ) => void;
  clearCart: () => void;
  applyPromo: (code: string) => { ok: boolean; message: string };
  clearPromo: () => void;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

interface StoredCart {
  items?: unknown;
  promo?: unknown;
}

function isCartItem(value: unknown): value is CartItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.productId === "string" &&
    typeof item.slug === "string" &&
    typeof item.name === "string" &&
    typeof item.price === "number" &&
    typeof item.image === "string" &&
    typeof item.subtitle === "string" &&
    typeof item.finish === "string" &&
    typeof item.quantity === "number" &&
    item.quantity > 0
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [promo, setPromo] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [ready, setReady] = useState(false);

  // Hydrating from localStorage must happen after mount to keep SSR output stable.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) {
        setItems(createSeedCart());
        setReady(true);
        return;
      }

      const parsed = JSON.parse(raw) as StoredCart | CartItem[];
      if (Array.isArray(parsed)) {
        setItems(parsed.filter(isCartItem));
      } else {
        if (Array.isArray(parsed.items)) {
          setItems(parsed.items.filter(isCartItem));
        }
        if (typeof parsed.promo === "string" && normalizePromo(parsed.promo)) {
          setPromo(parsed.promo);
        }
      }
    } catch {
      setItems(createSeedCart());
    } finally {
      setReady(true);
    }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify({ items, promo }),
      );
    } catch {
      // Storage can be unavailable in private browsing: the cart still works in memory.
    }
  }, [items, promo, ready]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const addItem = useCallback(
    (product: Product, quantity = 1, finish?: string) => {
      setItems((current) =>
        addCartItem(
          current,
          cartItemFromProduct(product, quantity, finish ?? product.defaultFinish),
        ),
      );
    },
    [],
  );

  const removeItem = useCallback((productId: string, finish: string) => {
    setItems((current) =>
      current.filter(
        (item) => !(item.productId === productId && item.finish === finish),
      ),
    );
  }, []);

  const updateQuantity = useCallback(
    (productId: string, finish: string, quantity: number) => {
      setItems((current) =>
        current.flatMap((item) => {
          if (item.productId !== productId || item.finish !== finish) return [item];
          if (quantity <= 0) return [];
          return [{ ...item, quantity: Math.min(quantity, 99) }];
        }),
      );
    },
    [],
  );

  const clearCart = useCallback(() => {
    setItems([]);
    setPromo(null);
  }, []);

  const applyPromo = useCallback((code: string) => {
    const normalized = normalizePromo(code);
    if (!normalized) {
      return {
        ok: false,
        message: "Code promo invalide. Essayez CORAL10.",
      };
    }
    setPromo(normalized);
    return {
      ok: true,
      message: "Code CORAL10 appliqué : -10 % sur votre commande.",
    };
  }, []);

  const clearPromo = useCallback(() => setPromo(null), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const totals = useMemo(() => computeTotals(items, promo), [items, promo]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totals,
      promo,
      isOpen,
      ready,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      applyPromo,
      clearPromo,
      openCart,
      closeCart,
    }),
    [
      items,
      totals,
      promo,
      isOpen,
      ready,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      applyPromo,
      clearPromo,
      openCart,
      closeCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart doit être utilisé dans un CartProvider");
  }
  return context;
}
