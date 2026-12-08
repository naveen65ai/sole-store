"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { products, type Product } from "@/app/lib/products";

export type Plan = "once" | "sub";

export type CartLine = {
  product: Product;
  qty: number;
  plan: Plan;
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  add: (productId: string, qty?: number, plan?: Plan) => void;
  remove: (productId: string, plan?: Plan) => void;
  setQty: (productId: string, qty: number, plan?: Plan) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "volt-cart-v1";

export function planPrice(product: Product, plan: Plan) {
  return plan === "sub"
    ? Math.round(product.price * 0.85 * 100) / 100
    : product.price;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as {
          id: string;
          qty: number;
          plan?: Plan;
        }[];
        const restored: CartLine[] = [];
        for (const row of saved) {
          const product = products.find((p) => p.id === row.id);
          if (product && row.qty > 0) {
            restored.push({
              product,
              qty: Math.min(row.qty, 99),
              plan: row.plan === "sub" ? "sub" : "once",
            });
          }
        }
        setLines(restored);
      }
    } catch {
      // corrupted storage, start clean
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(
          lines.map((l) => ({
            id: l.product.id,
            qty: l.qty,
            plan: l.plan,
          }))
        )
      );
    } catch {
      // storage unavailable, cart still works in memory
    }
  }, [lines, hydrated]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const add = useCallback(
    (productId: string, qty = 1, plan: Plan = "once") => {
      const product = products.find((p) => p.id === productId);
      if (!product) return;
      const amount = Math.max(1, Math.min(qty, 99));
      setLines((prev) => {
        const existing = prev.find(
          (l) => l.product.id === productId && l.plan === plan
        );
        if (existing) {
          return prev.map((l) =>
            l.product.id === productId && l.plan === plan
              ? { ...l, qty: Math.min(l.qty + amount, 99) }
              : l
          );
        }
        return [...prev, { product, qty: amount, plan }];
      });
      setIsOpen(true);
    },
    []
  );

  const remove = useCallback((productId: string, plan: Plan = "once") => {
    setLines((prev) =>
      prev.filter((l) => !(l.product.id === productId && l.plan === plan))
    );
  }, []);

  const setQty = useCallback(
    (productId: string, qty: number, plan: Plan = "once") => {
      setLines((prev) =>
        qty <= 0
          ? prev.filter(
              (l) => !(l.product.id === productId && l.plan === plan)
            )
          : prev.map((l) =>
              l.product.id === productId && l.plan === plan
                ? { ...l, qty: Math.min(qty, 99) }
                : l
            )
      );
    },
    []
  );

  const clear = useCallback(() => setLines([]), []);

  const count = useMemo(
    () => lines.reduce((sum, l) => sum + l.qty, 0),
    [lines]
  );
  const subtotal = useMemo(
    () =>
      lines.reduce(
        (sum, l) => sum + l.qty * planPrice(l.product, l.plan),
        0
      ),
    [lines]
  );

  const value = useMemo(
    () => ({
      lines,
      count,
      subtotal,
      isOpen,
      openCart,
      closeCart,
      add,
      remove,
      setQty,
      clear,
    }),
    [
      lines,
      count,
      subtotal,
      isOpen,
      openCart,
      closeCart,
      add,
      remove,
      setQty,
      clear,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

export function money(n: number) {
  return "$" + n.toFixed(2);
}
