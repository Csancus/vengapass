"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export interface CartItem {
  offerId: number;
  slug: string;
  title: string;
  vendor: string;
  image: string;
  price: number;
  qty: number;
}

export interface PurchasedVoucher {
  code: string;
  orderId: string;
  offerId: number;
  title: string;
  vendor: string;
  image: string;
  price: number;
  holder: string;
  email: string;
  gift: boolean;
  purchasedAt: string;
  expiresAt: string;
  status?: "activo" | "canjeado" | "caducado" | "reembolsado";
  pdfUrl?: string;
}

interface CartCtx {
  items: CartItem[];
  count: number;
  total: number;
  ready: boolean;
  add: (item: Omit<CartItem, "qty">, qty?: number) => void;
  setQty: (offerId: number, qty: number) => void;
  remove: (offerId: number) => void;
  clear: () => void;
}

const Ctx = createContext<CartCtx | null>(null);
const KEY = "vp_cart_v1";
export const PURCHASES_KEY = "vp_purchases_v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from localStorage once
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, ready]);

  const add = useCallback((item: Omit<CartItem, "qty">, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((p) => p.offerId === item.offerId);
      if (found) return prev.map((p) => (p.offerId === item.offerId ? { ...p, qty: Math.min(10, p.qty + qty) } : p));
      return [...prev, { ...item, qty }];
    });
  }, []);
  const setQty = useCallback((offerId: number, qty: number) => {
    setItems((prev) => (qty <= 0 ? prev.filter((p) => p.offerId !== offerId) : prev.map((p) => (p.offerId === offerId ? { ...p, qty: Math.min(10, qty) } : p))));
  }, []);
  const remove = useCallback((offerId: number) => setItems((prev) => prev.filter((p) => p.offerId !== offerId)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items,
      ready,
      count: items.reduce((s, i) => s + i.qty, 0),
      total: items.reduce((s, i) => s + i.qty * i.price, 0),
      add,
      setQty,
      remove,
      clear,
    }),
    [items, ready, add, setQty, remove, clear],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}

export function readPurchases(): PurchasedVoucher[] {
  try {
    return JSON.parse(localStorage.getItem(PURCHASES_KEY) ?? "[]");
  } catch {
    return [];
  }
}
