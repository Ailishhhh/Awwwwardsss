"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct, type Product } from "@/lib/site-data";

type CartLine = {
  slug: string;
  size: string;
  quantity: number;
};

type ResolvedCartLine = CartLine & { product: Product };

type CartContextValue = {
  lines: ResolvedCartLine[];
  count: number;
  total: number;
  isOpen: boolean;
  addItem: (slug: string, size: string) => void;
  removeItem: (slug: string, size: string) => void;
  updateQuantity: (slug: string, size: string, quantity: number) => void;
  clearCart: () => void;
  openBag: () => void;
  closeBag: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "infinite-aura-bag";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setLines(JSON.parse(saved) as CartLine[]);
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [hydrated, lines]);

  const addItem = useCallback((slug: string, size: string) => {
    setLines((current) => {
      const existing = current.find((line) => line.slug === slug && line.size === size);
      if (existing) {
        return current.map((line) =>
          line.slug === slug && line.size === size ? { ...line, quantity: line.quantity + 1 } : line,
        );
      }
      return [...current, { slug, size, quantity: 1 }];
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((slug: string, size: string) => {
    setLines((current) => current.filter((line) => line.slug !== slug || line.size !== size));
  }, []);

  const updateQuantity = useCallback((slug: string, size: string, quantity: number) => {
    if (quantity < 1) {
      setLines((current) => current.filter((line) => line.slug !== slug || line.size !== size));
      return;
    }
    setLines((current) =>
      current.map((line) => (line.slug === slug && line.size === size ? { ...line, quantity } : line)),
    );
  }, []);

  const resolvedLines = useMemo(
    () =>
      lines.flatMap((line) => {
        const product = getProduct(line.slug);
        return product ? [{ ...line, product }] : [];
      }),
    [lines],
  );
  const count = resolvedLines.reduce((sum, line) => sum + line.quantity, 0);
  const total = resolvedLines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);

  const value = useMemo(
    () => ({
      lines: resolvedLines,
      count,
      total,
      isOpen,
      addItem,
      removeItem,
      updateQuantity,
      clearCart: () => setLines([]),
      openBag: () => setIsOpen(true),
      closeBag: () => setIsOpen(false),
    }),
    [addItem, count, isOpen, removeItem, resolvedLines, total, updateQuantity],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
