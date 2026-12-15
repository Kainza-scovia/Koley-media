import { Link } from "@tanstack/react-router";
import { ShoppingBag, User, Heart, X, Trash2, Menu, Home, Store } from "lucide-react";
import { useState, useEffect } from "react";
import logo from "@/assets/Koley_logo.png";
import { useCart } from "@/lib/cart";
import { useWishlist } from "@/lib/wishlist";
import { products } from "@/lib/catalog";

export function SiteHeader() {
  const { count, add } = useCart();
  const { count: wishCount, ids, toggle } = useWishlist();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [openSignIn, setOpenSignIn] = useState(false);
  const [openWishlist, setOpenWishlist] = useState(false);
  const [openMobileMenu, setOpenMobileMenu] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    const readUser = () => setUserEmail(localStorage.getItem("koley_user_email"));
    readUser();
    window.addEventListener("storage", readUser);
    window.addEventListener("koley-auth-change", readUser);
    return () => {
      window.removeEventListener("storage", readUser);
      window.removeEventListener("koley-auth-change", readUser);
    };
  }, []);

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    localStorage.setItem("koley_user_email", email.trim());
    window.dispatchEvent(new Event("koley-auth-change"));
    setUserEmail(email.trim());
    setOpenSignIn(false);
    setEmail("");
    setPassword("");
  };

  const handleSignOut = () => {
    localStorage.removeItem("koley_user_email");
    window.dispatchEvent(new Event("koley-auth-change"));
    setUserEmail(null);
    setOpenMobileMenu(false);
  };

  const savedProducts = products.filter((p) => ids.includes(p.id));

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:py-4">
          {/* Brand / Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3" onClick={() => setOpenMobileMenu(false)}>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-primary/10 sm:h-12 sm:w-12">
              <img
                src={logo}
                alt="Koley Media & Advertising"
                className="h-full w-full object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  if (e.currentTarget.parentElement) {
                    e.currentTarget.parentElement.innerHTML =
                      '<span class="font-display text-base font-bold text-primary sm:text-xl">KM</span>';
                  }
                }}
              />
            </div>
            <span className="font-display text-lg font-semibold tracking-tight text-primary whitespace-nowrap sm:text-2xl">
              Koley Media
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 text-base font-medium md:flex md:gap-8 md:text-lg">
            <Link
              to="/"
              className="text-foreground/80 transition-colors hover:text-primary"
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-primary font-semibold" }}
            >
              Home
            </Link>

            <Link
              to="/shop"
              className="text-foreground/80 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary font-semibold" }}
            >
              Shop
            </Link>

            {userEmail ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex cursor-pointer items-center gap-2 text-foreground/80 transition-colors hover:text-primary"
                title="Click to sign out"
              >
                <User className="h-5 w-5" />
                {userEmail.split("@")[0]}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setOpenSignIn(true)}
                className="inline-flex cursor-pointer items-center gap-2 text-foreground/80 transition-colors hover:text-primary"
              >
                <User className="h-5 w-5" />
                Sign in
              </button>
            )}

            <button
              type="button"
              onClick={() => setOpenWishlist(true)}
              aria-label="Wishlist"
              className="relative grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-border/60 text-foreground/80 transition-colors hover:border-gold hover:text-primary"
            >
              <Heart className="h-5 w-5" />
              {wishCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-gold text-xs font-bold text-accent-foreground shadow">
                  {wishCount}
                </span>
              )}
            </button>

            <Link
              to="/cart"
              className="relative flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-lg font-medium text-primary-foreground shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <ShoppingBag className="h-6 w-6" />
              <span>Cart</span>
              {count > 0 && (
                <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-gold text-xs font-bold text-accent-foreground shadow">
                  {count}
                </span>
              )}
            </Link>
          </nav>

          {/* Mobile Icon Navigation */}
          <div className="flex items-center gap-1.5 md:hidden">
            <button
              type="button"
              onClick={() => setOpenWishlist(true)}
              aria-label="Wishlist"
              className="relative grid h-10 w-10 place-items-center rounded-full border border-border/60 text-foreground/80"
            >
              <Heart className="h-5 w-5" />
              {wishCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 grid h-4 w-4 place-items-center rounded-full bg-gold text-[10px] font-bold text-accent-foreground shadow">
                  {wishCount}
                </span>
              )}
            </button>

            <Link
              to="/cart"
              className="relative grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground"
              aria-label="Cart"
            >
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-gold text-[10px] font-bold text-accent-foreground shadow">
                  {count}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setOpenMobileMenu((v) => !v)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-border/60 text-primary"
            >
              {openMobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {openMobileMenu && (
          <div className="border-t border-border/60 bg-background px-4 py-3 md:hidden">
            <nav className="flex flex-col gap-1 text-base font-medium">
              <Link
                to="/"
                onClick={() => setOpenMobileMenu(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-foreground/90 hover:bg-secondary"
                activeOptions={{ exact: true }}
                activeProps={{ className: "text-primary font-semibold bg-secondary" }}
              >
                <Home className="h-5 w-5" />
                Home
              </Link>

              <Link
                to="/shop"
                onClick={() => setOpenMobileMenu(false)}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-foreground/90 hover:bg-secondary"
                activeProps={{ className: "text-primary font-semibold bg-secondary" }}
              >
                <Store className="h-5 w-5" />
                Shop
              </Link>

              {userEmail ? (
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-foreground/90 hover:bg-secondary"
                >
                  <User className="h-5 w-5" />
                  {userEmail.split("@")[0]} (Sign out)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setOpenMobileMenu(false);
                    setOpenSignIn(true);
                  }}
                  className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-foreground/90 hover:bg-secondary"
                >
                  <User className="h-5 w-5" />
                  Sign in
                </button>
              )}
            </nav>
          </div>
        )}
      </header>

      {/* Sign In Modal */}
      {openSignIn && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setOpenSignIn(false)}
        >
          <div
            className="relative w-full max-w-sm rounded-2xl border bg-card p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpenSignIn(false)}
              aria-label="Close sign in"
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-secondary hover:text-primary"
            >
              <X className="h-4 w-4" />
            </button>

            <h2 className="font-display text-2xl font-semibold text-primary">Sign in</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Welcome back to Koley Media &amp; Advertising.
            </p>

            <form onSubmit={handleSignInSubmit} className="mt-5 space-y-3">
              <div>
                <label className="mb-1 block text-sm font-medium">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border bg-background px-3 py-2 text-sm outline-none focus:border-gold"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border bg-background px-3 py-2 text-sm outline-none focus:border-gold"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-primary px-5 py-2.5 font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
              >
                Sign in
              </button>
            </form>

            <div className="my-4 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="h-px flex-1 bg-border" />
              OR
              <span className="h-px flex-1 bg-border" />
            </div>

            <button
              type="button"
              onClick={() => alert("Google sign-in will be enabled once the backend is connected (Phase 2).")}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-gold"
            >
              Continue with Google
            </button>
          </div>
        </div>
      )}

      {/* Wishlist Modal */}
      {openWishlist && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setOpenWishlist(false)}
        >
          <div
            className="relative flex max-h-[80vh] w-full max-w-md flex-col rounded-2xl border bg-card p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpenWishlist(false)}
              aria-label="Close wishlist"
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-secondary hover:text-primary"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-gold" />
              <h2 className="font-display text-2xl font-semibold text-primary">Your Wishlist</h2>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {savedProducts.length === 0
                ? "Your wishlist is currently empty."
                : `${savedProducts.length} item(s) saved.`}
            </p>

            <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
              {savedProducts.length === 0 ? (
                <div className="rounded-xl border bg-background p-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    Click the heart on any product to save it here.
                  </p>
                  <button
                    type="button"
                    onClick={() => setOpenWishlist(false)}
                    className="mt-4 rounded-full bg-gold px-5 py-2 text-sm font-semibold text-accent-foreground"
                  >
                    Browse services
                  </button>
                </div>
              ) : (
                savedProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex flex-col gap-3 rounded-xl border bg-background p-3 sm:flex-row sm:items-center"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-secondary">
                        <img
                          src={p.image || "/placeholder.png"}
                          alt={p.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-primary">{p.name}</p>
                        <p className="text-xs text-muted-foreground">
                          UGX {p.price.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <button
                        type="button"
                        onClick={() => {
                          add(p.id);
                          setAddedId(p.id);
                          setTimeout(() => setAddedId(null), 1200);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-transform hover:scale-105"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        {addedId === p.id ? "Added!" : "Add to cart"}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggle(p.id)}
                        aria-label="Remove from wishlist"
                        className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {savedProducts.length > 0 && (
              <div className="mt-4 border-t pt-4">
                <Link
                  to="/cart"
                  onClick={() => setOpenWishlist(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-2.5 font-semibold text-accent-foreground transition-transform hover:scale-[1.02]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Go to Cart
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-20 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-6 h-1 w-32 rounded-full bg-gradient-gold" />
        <p className="font-display text-2xl font-semibold">Koley Media &amp; Advertising</p>
        <p className="mt-2 max-w-md text-sm opacity-80">
          Logos, branding, signposts, prizes and print — designed to be remembered.
        </p>
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs opacity-70 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Koley Media &amp; Advertising. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/" className="hover:underline">Home</Link>
            <Link to="/shop" className="hover:underline">Shop</Link>
            <Link to="/cart" className="hover:underline">Cart</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppButton() {
  const WHATSAPP_NUMBER = "256705610792";
  const DEFAULT_MESSAGE = "Hello Koley Media, I'd like to inquire about your services.";
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 active:scale-95"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7"
      >
        <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      </svg>
    </a>
  );
}