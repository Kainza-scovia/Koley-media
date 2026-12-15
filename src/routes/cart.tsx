import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Minus, Plus, CheckCircle2 } from "lucide-react";
import { formatUGX } from "@/lib/catalog";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — Koley Media & Advertising" },
      { name: "description", content: "Review your branding order and send it to Koley Media." },
      { property: "og:title", content: "Your Cart — Koley Media & Advertising" },
      { property: "og:description", content: "Review your branding order and send it to Koley Media." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Cart,
});

function Cart() {
  const { lines, setQty, total, clear } = useCart();
  const [done, setDone] = useState(false);
  const input = "w-full rounded-xl border bg-card px-4 py-3 text-sm outline-none focus:border-primary";

  const submit = (e: FormEvent) => { e.preventDefault(); clear(); setDone(true); };

  if (done) return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <CheckCircle2 className="mx-auto h-14 w-14 text-gold" />
      <h1 className="mt-4 text-3xl font-semibold text-primary">Order received!</h1>
      <p className="mt-2 text-muted-foreground">Our design team will contact you shortly to confirm details and payment.</p>
      <Link to="/shop" className="mt-6 inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Keep shopping</Link>
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-4xl font-semibold text-primary">Your cart</h1>
      <div className="mt-2 h-1 w-20 rounded-full bg-gradient-gold" />
      {lines.length === 0 ? (
        <div className="mt-10 rounded-2xl border bg-card p-10 text-center">
          <p className="text-muted-foreground">Your cart is empty.</p>
          <Link to="/shop" className="mt-4 inline-block rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Browse the shop</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="space-y-3">
            {lines.map((l) => (
              <div key={l.id} className="flex items-center justify-between gap-4 rounded-2xl border bg-card p-4">
                <div>
                  <p className="font-semibold">{l.product.name}</p>
                  <p className="text-sm text-muted-foreground">{formatUGX(l.product.price)} · {l.product.unit}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button aria-label="Decrease" onClick={() => setQty(l.id, l.qty - 1)} className="grid h-8 w-8 place-items-center rounded-full bg-secondary text-primary"><Minus className="h-4 w-4" /></button>
                  <span className="w-6 text-center font-semibold">{l.qty}</span>
                  <button aria-label="Increase" onClick={() => setQty(l.id, l.qty + 1)} className="grid h-8 w-8 place-items-center rounded-full bg-secondary text-primary"><Plus className="h-4 w-4" /></button>
                  <span className="w-32 text-right font-display font-semibold text-primary">{formatUGX(l.qty * l.product.price)}</span>
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={submit} className="h-fit space-y-3 rounded-2xl bg-primary p-6 text-primary-foreground shadow-card">
            <div className="flex justify-between text-lg"><span>Estimated total</span><span className="font-display font-semibold text-gold">{formatUGX(total)}</span></div>
            <p className="text-xs opacity-75">Final price confirmed after we review your design brief.</p>
            <input required placeholder="Full name" className={`${input} text-foreground`} />
            <input required type="tel" placeholder="Phone number" className={`${input} text-foreground`} />
            <input type="email" placeholder="Email (optional)" className={`${input} text-foreground`} />
            <textarea rows={3} placeholder="Tell us about your brand, colours, deadline…" className={`${input} text-foreground`} />
            <button className="w-full rounded-full bg-gold py-3 font-semibold text-accent-foreground transition-transform hover:scale-[1.02]">Place order</button>
          </form>
        </div>
      )}
    </div>
  );
}
