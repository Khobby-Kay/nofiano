"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { addToCart, cartCount, CartItem, readCart, removeFromCart, updateQty, writeCart } from "@/lib/cart";

type CartContextValue = {
  items: CartItem[];
  count: number;
  add: (item: CartItem) => void;
  remove: (productId: string, variantId?: string) => void;
  setQty: (productId: string, variantId: string | undefined, quantity: number) => void;
  replace: (items: CartItem[]) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(readCart());
    const sync = () => setItems(readCart());
    window.addEventListener("nofiano-cart", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("nofiano-cart", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const value = useMemo(
    () => ({
      items,
      count: cartCount(items),
      add: (item: CartItem) => setItems(addToCart(item)),
      remove: (productId: string, variantId?: string) => setItems(removeFromCart(productId, variantId)),
      setQty: (productId: string, variantId: string | undefined, quantity: number) =>
        setItems(updateQty(productId, variantId, quantity)),
      replace: (next: CartItem[]) => {
        writeCart(next);
        setItems(next);
      },
    }),
    [items],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
