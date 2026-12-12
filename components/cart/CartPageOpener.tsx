"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { useCart } from "@/components/cart/CartProvider";

export function CartPageOpener() {
  const { isOpen, openCart } = useCart();
  const router = useRouter();
  const wasOpenRef = useRef(false);

  useEffect(() => {
    openCart();
    // The drawer is intentionally opened on mount for the dedicated /panier view.
  }, [openCart]);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      return;
    }
    if (wasOpenRef.current) {
      router.push("/");
    }
  }, [isOpen, router]);

  return null;
}
