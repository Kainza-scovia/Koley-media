import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Heart, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { products, formatUGX } from "@/lib/catalog";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";

export const Route = createFileRoute("/product/$id")({
  component: ProductDetail,
});

function ProductDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  const { add } = useCart();
  const { toggle, has } = useWishlist();

  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold text-primary">
          Product not found
        </h1>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-full bg-gold px-6 py-2.5 font-semibold text-accent-foreground"
        >
          Back to shop
        </Link>
      </section>
    );
  }

  const saved = has(product.id);
  const options = product.colors || [];

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) add(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <button
        type="button"
        onClick={() => navigate({ to: "/shop" })}
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to shop
      </button>

      <div className="grid gap-10 md:grid-cols-2">
        {/* Image */}
        <div className="overflow-hidden rounded-3xl border bg-secondary">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Details */}
        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {product.category}
          </span>
          <h1 className="mt-2 font-display text-4xl font-semibold text-primary">
            {product.name}
          </h1>
          <p className="mt-3 font-display text-3xl font-semibold text-gold">
            {formatUGX(product.price)}
          </p>

          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          {/* Color / Option selector */}
          {options.length > 0 && (
            <div className="mt-6">
              <p className="text-sm font-semibold text-primary">
                Available options:
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {options.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                      selectedColor === color
                        ? "border-gold bg-gold/15 text-primary"
                        : "border-border text-muted-foreground hover:border-gold"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mt-6 flex items-center gap-3">
            <span className="text-sm font-semibold text-primary">Quantity:</span>
            <div className="flex items-center rounded-full border">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="grid h-9 w-9 place-items-center text-lg font-bold text-primary hover:bg-secondary"
              >
                −
              </button>
              <span className="w-10 text-center text-sm font-semibold">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="grid h-9 w-9 place-items-center text-lg font-bold text-primary hover:bg-secondary"
              >
                +
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105"
            >
              <ShoppingBag className="h-5 w-5" />
              {added ? "Added!" : "Add to cart"}
            </button>

            <button
              type="button"
              onClick={() => toggle(product.id)}
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3.5 font-semibold text-primary transition-colors hover:border-gold"
            >
              <Heart
                className={`h-5 w-5 ${
                  saved ? "fill-red-500 text-red-500" : ""
                }`}
              />
              {saved ? "Saved" : "Wishlist"}
            </button>
          </div>

          <div className="mt-8 rounded-2xl border bg-card p-5 text-sm text-muted-foreground">
            <p className="font-semibold text-primary">Need a custom quote?</p>
            <p className="mt-1">
              Contact Koley Media on WhatsApp at{" "}
              <span className="font-semibold text-primary">0705 610 792</span>{" "}
              for bulk orders or custom designs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}