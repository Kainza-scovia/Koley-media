import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { products, type Product } from "./catalog";

type Line = { id: string; qty: number };
type Ctx = {
  lines: (Line & { product: Product })[];
  add: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  count: number;
  total: number;
};
const CartCtx = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  useEffect(() => {
    try { setLines(JSON.parse(localStorage.getItem("koley-cart") ?? "[]")); } catch { /* ignore */ }
  }, []);
  const save = (next: Line[]) => { setLines(next); localStorage.setItem("koley-cart", JSON.stringify(next)); };
  const full = lines.flatMap((l) => { const p = products.find((x) => x.id === l.id); return p ? [{ ...l, product: p }] : []; });
  const value: Ctx = {
    lines: full,
    add: (id) => { const e = lines.find((l) => l.id === id); save(e ? lines.map((l) => l.id === id ? { ...l, qty: l.qty + 1 } : l) : [...lines, { id, qty: 1 }]); },
    setQty: (id, qty) => save(qty <= 0 ? lines.filter((l) => l.id !== id) : lines.map((l) => l.id === id ? { ...l, qty } : l)),
    clear: () => save([]),
    count: full.reduce((s, l) => s + l.qty, 0),
    total: full.reduce((s, l) => s + l.qty * l.product.price, 0),
  };
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}
export function useCart() { const c = useContext(CartCtx); if (!c) throw new Error("no cart"); return c; }
