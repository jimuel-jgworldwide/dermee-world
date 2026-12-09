"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { featuredProducts } from "./site-data";

const STORAGE_KEY = "dermee-cart-v1";

export type CartLine = { slug: string; variantId: string; quantity: number };
type CartContextValue = {
  lines: CartLine[];
  itemCount: number;
  hydrated: boolean;
  addItem: (slug: string, variantId?: string) => void;
  setQuantity: (slug: string, variantId: string, quantity: number) => void;
  removeItem: (slug: string, variantId: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function readCart(): CartLine[] {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(saved)) return [];
    const restored: CartLine[] = [];
    const legacySlugs: Record<string, string> = {
      "midnight-dusk": "midnight-dusk-single",
      "english-bloom": "english-bloom-single",
      "english-bloom-soap": "english-bloom-single",
    };
    for (const line of saved) {
      if (typeof line?.slug !== "string" || !Number.isInteger(line?.quantity) || line.quantity < 1) continue;
      const slug = line.slug === "dermee-bar-soap"
        ? (line.variantId === "default" ? "english-bloom-single" : line.variantId)
        : (legacySlugs[line.slug] ?? line.slug);
      const product = featuredProducts.find((item) => item.slug === slug);
      if (!product) continue;
      const variantId = "default";
      const existing = restored.find((item) => item.slug === slug && item.variantId === variantId);
      if (existing) existing.quantity += line.quantity;
      else restored.push({ slug, variantId, quantity: line.quantity });
    }
    return restored;
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setLines(readCart());
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [hydrated, lines]);

  const value = useMemo<CartContextValue>(() => ({
    lines,
    itemCount: lines.reduce((sum, line) => sum + line.quantity, 0),
    hydrated,
    addItem: (slug, variantId = "default") => setLines((current) => {
      const existing = current.find((line) => line.slug === slug && line.variantId === variantId);
      return existing
        ? current.map((line) => line.slug === slug && line.variantId === variantId ? { ...line, quantity: line.quantity + 1 } : line)
        : [...current, { slug, variantId, quantity: 1 }];
    }),
    setQuantity: (slug, variantId, quantity) => setLines((current) => quantity < 1
      ? current.filter((line) => line.slug !== slug || line.variantId !== variantId)
      : current.map((line) => line.slug === slug && line.variantId === variantId ? { ...line, quantity } : line)),
    removeItem: (slug, variantId) => setLines((current) => current.filter((line) => line.slug !== slug || line.variantId !== variantId)),
  }), [hydrated, lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
