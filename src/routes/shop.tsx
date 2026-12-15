import { createFileRoute, Link } from "@tanstack/react-router";
import { categories, products } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): { c?: string } => (typeof s["c"] === "string" ? { c: s["c"] } : {}),
  head: () => ({
    meta: [
      { title: "Shop — Koley Media & Advertising" },
      { name: "description", content: "Browse logo design, branded items, signposts, trophies, print and digital design services." },
      { property: "og:title", content: "Shop — Koley Media & Advertising" },
      { property: "og:description", content: "Browse branding services and products from Koley Media." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

function Shop() {
  const { c } = Route.useSearch();
  const list = c ? products.filter((p) => p.category === c) : products;
  const chip = "rounded-full border px-4 py-2 text-sm font-medium transition-colors";
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-4xl font-semibold text-primary">Shop</h1>
      <div className="mt-2 h-1 w-20 rounded-full bg-gradient-gold" />
      <div className="mt-8 flex flex-wrap gap-2">
        <Link to="/shop" search={{}} className={`${chip} ${!c ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-gold"}`}>All</Link>
        {categories.map((cat) => (
          <Link key={cat} to="/shop" search={{ c: cat }} className={`${chip} ${c === cat ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:border-gold"}`}>{cat}</Link>
        ))}
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
