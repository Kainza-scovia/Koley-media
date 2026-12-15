import { createFileRoute, Link } from "@tanstack/react-router";
import { PenTool, Shirt, Signpost, Trophy, Printer, Smartphone } from "lucide-react";
import { useRef } from "react";
import { products } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";
import heroBg from "@/assets/hero-bg.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Koley Media & Advertising — Branding, Logos & Signposts" },
      { name: "description", content: "Order logo design, branded items, signposts, trophies and print from Koley Media & Advertising." },
      { property: "og:title", content: "Koley Media & Advertising — Branding, Logos & Signposts" },
      { property: "og:description", content: "Order logo design, branded items, signposts, trophies and print from Koley Media." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { icon: PenTool, label: "Logos & Identity" },
  { icon: Shirt, label: "Branded Items" },
  { icon: Signpost, label: "Signposts" },
  { icon: Trophy, label: "Prizes & Awards" },
  { icon: Printer, label: "Print" },
  { icon: Smartphone, label: "Digital" },
];

function Index() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const pause = () => trackRef.current?.classList.add("paused");
  const resume = () => trackRef.current?.classList.remove("paused");

  return (
    <>
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <img
          src={heroBg}
          alt="Koley Media print production"
          className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
        />
        <div className="animate-hero-purple pointer-events-none absolute inset-y-0 -left-1/4 w-[80%] bg-gradient-to-r from-primary/95 via-primary/70 to-transparent blur-2xl" />
        <div className="animate-hero-aura pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-primary/60 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-24 md:py-36">
          <div className="animate-fade-up mb-6 h-1.5 w-28 rounded-full bg-gradient-gold shadow-sm" />

          <h1 className="animate-fade-up-delay-1 max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)] md:text-6xl lg:text-7xl">
            Brands people{" "}
            <span className="animate-gold-shimmer inline-block">remember.</span>
          </h1>

          <p className="animate-fade-up-delay-2 mt-6 max-w-lg text-lg leading-relaxed opacity-95 drop-shadow-[0_1px_10px_rgba(0,0,0,0.65)]">
            Logos, branded merchandise, signposts, trophies and print — designed and delivered by Koley Media & Advertising.
          </p>

          <div className="animate-fade-up-delay-3 mt-9 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="rounded-full bg-gold px-7 py-3.5 font-semibold text-accent-foreground shadow-lg ring-1 ring-black/5 transition-all hover:scale-105 hover:shadow-xl"
            >
              Shop services
            </Link>
            <Link
              to="/cart"
              className="rounded-full border border-white/50 bg-black/25 px-7 py-3.5 font-semibold backdrop-blur-sm transition-all hover:bg-white/15 hover:border-white/80"
            >
              View cart
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-semibold text-primary">What we do</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-6">
          {services.map(({ icon: Icon, label }) => (
            <Link
              key={label}
              to="/shop"
              search={{ c: label }}
              className="flex flex-col items-center gap-3 rounded-2xl border bg-card p-5 text-center text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-secondary text-primary">
                <Icon className="h-6 w-6" />
              </span>
              {label}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-semibold text-primary">Popular picks</h2>
          <Link
            to="/shop"
            className="text-sm font-semibold text-primary underline decoration-gold decoration-2 underline-offset-4"
          >
            See all
          </Link>
        </div>

        {/* Mobile: horizontal marquee — hold to pause, drag to scroll freely */}
        <div className="relative mt-8 overflow-hidden py-2 md:hidden">
          <div
            className="marquee-container"
            onTouchStart={pause}
            onTouchEnd={resume}
            onTouchCancel={resume}
            onMouseDown={pause}
            onMouseUp={resume}
            onMouseLeave={resume}
          >
            <div ref={trackRef} className="marquee-track">
              {[...products.slice(0, 8), ...products.slice(0, 8)].map((p, i) => (
                <div key={`${p.id}-m-${i}`} className="w-56 shrink-0">
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop: normal 4-column grid */}
        <div className="mt-8 hidden gap-6 sm:grid-cols-2 lg:grid-cols-4 md:grid">
          {products.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Explore Productions — Facebook Marketplace style on mobile */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl font-semibold text-primary">Explore Productions</h2>
          <Link
            to="/shop"
            className="text-sm font-semibold text-primary underline decoration-gold decoration-2 underline-offset-4"
          >
            See all
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {products.map((p) => (
            <Link
              key={p.id}
              to="/product/$id"
              params={{ id: p.id }}
              className="group flex flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-secondary">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-2.5 sm:p-3">
                <p className="font-display text-sm font-semibold text-primary sm:text-base">
                  UGX {p.price.toLocaleString()}
                </p>
                <p className="mt-0.5 line-clamp-2 text-xs text-foreground/80 sm:text-sm">
                  {p.name}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {p.category}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}