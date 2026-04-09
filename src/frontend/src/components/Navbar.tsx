import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  Heart,
  LogOut,
  Menu,
  Search,
  ShoppingCart,
  Store,
  User,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { products } from "../data/products";

type NavLink = {
  label: string;
  to: string;
  anchor?: boolean;
  anchorId?: string;
};

const navLinks: NavLink[] = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  {
    label: "New Arrivals",
    to: "/#new-arrivals",
    anchor: true,
    anchorId: "new-arrivals",
  },
  {
    label: "Collections",
    to: "/#collections",
    anchor: true,
    anchorId: "collections",
  },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const { totalItems } = useCart();
  const { totalItems: wishCount } = useWishlist();
  const { isAuthenticated, user, logout } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchResults, setSearchResults] = useState<typeof products>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }
    const q = searchQuery.toLowerCase();
    setSearchResults(
      products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q),
        )
        .slice(0, 5),
    );
  }, [searchQuery]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node))
        setSearchOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate({
        to: "/shop",
        search: { q: searchQuery, category: undefined, filter: undefined },
      });
      setSearchQuery("");
      setSearchOpen(false);
    }
  };

  const handleAnchorClick = (e: React.MouseEvent, anchorId: string) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname === "/") {
      document.getElementById(anchorId)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate({ to: "/" }).then(() => {
        setTimeout(() => {
          document
            .getElementById(anchorId)
            ?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      });
    }
  };

  const navLinkClass =
    "text-xs font-sans font-medium uppercase tracking-widest transition-colors hover:text-fm-gold";
  const mobileNavLinkClass =
    "text-sm font-sans font-medium uppercase tracking-wider py-2 border-b";

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "shadow-nav" : ""}`}
      style={{ backgroundColor: "var(--fm-background)" }}
    >
      {/* Row 1 */}
      <div className="border-b" style={{ borderColor: "var(--fm-border)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <Link
            to="/"
            className="font-serif text-2xl font-bold tracking-wide"
            style={{ color: "var(--fm-brown-primary)" }}
            data-ocid="nav.link"
          >
            Furnish<span style={{ color: "var(--fm-gold)" }}>Me</span>
          </Link>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-1.5 rounded-full transition-colors hover:bg-fm-beige md:hidden"
              style={{ color: "var(--fm-brown-secondary)" }}
              aria-label="Search"
              data-ocid="nav.search_input"
            >
              <Search size={18} />
            </button>
            <Link
              to="/wishlist"
              className="relative p-1.5 rounded-full transition-colors hover:bg-fm-beige"
              style={{ color: "var(--fm-brown-secondary)" }}
              data-ocid="nav.wishlist_button"
            >
              <Heart size={18} />
              {wishCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: "var(--fm-gold)",
                    fontSize: "10px",
                  }}
                >
                  {wishCount}
                </span>
              )}
            </Link>
            <Link
              to="/cart"
              className="relative p-1.5 rounded-full transition-colors hover:bg-fm-beige"
              style={{ color: "var(--fm-brown-secondary)" }}
              data-ocid="nav.cart_button"
            >
              <ShoppingCart size={18} />
              {totalItems > 0 && (
                <span
                  className="absolute -top-1 -right-1 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center"
                  style={{
                    backgroundColor: "var(--fm-espresso)",
                    fontSize: "10px",
                  }}
                >
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Desktop: Auth buttons */}
            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-2">
                <span
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-sans font-semibold"
                  style={{ color: "var(--fm-brown-secondary)" }}
                  data-ocid="nav.account_display"
                >
                  <User size={14} />
                  {user?.email ?? ""}
                </span>
                <button
                  type="button"
                  onClick={logout}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-sans font-semibold uppercase tracking-wider transition-all hover:opacity-80"
                  style={{
                    border: "1.5px solid var(--fm-espresso)",
                    color: "var(--fm-espresso)",
                  }}
                  data-ocid="nav.logout_button"
                >
                  <LogOut size={14} />
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-sans font-semibold uppercase tracking-wider transition-all hover:opacity-80"
                  style={{
                    border: "1.5px solid var(--fm-espresso)",
                    color: "var(--fm-espresso)",
                  }}
                  data-ocid="nav.login_button"
                >
                  <User size={14} />
                  Login
                </Link>
                <Link
                  to="/seller-login"
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-sans font-semibold uppercase tracking-wider transition-all hover:opacity-80"
                  style={{
                    border: "1.5px solid var(--fm-gold)",
                    color: "var(--fm-gold)",
                  }}
                  data-ocid="nav.seller_login_button"
                >
                  <Store size={14} />
                  Seller
                </Link>
              </>
            )}

            <button
              type="button"
              className="md:hidden p-1.5"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              style={{ color: "var(--fm-brown-primary)" }}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>
      {/* Row 2 */}
      <div
        className="hidden md:block border-b"
        style={{
          borderColor: "var(--fm-border)",
          backgroundColor: "var(--fm-background)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-11 flex items-center justify-between">
          <nav className="flex items-center gap-7">
            {navLinks.map((link) =>
              link.anchor ? (
                <a
                  key={link.label}
                  href={link.to}
                  onClick={(e) => handleAnchorClick(e, link.anchorId!)}
                  className={navLinkClass}
                  style={{ color: "var(--fm-brown-secondary)" }}
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  to={link.to}
                  className={navLinkClass}
                  style={{ color: "var(--fm-brown-secondary)" }}
                  data-ocid="nav.link"
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>
          <div ref={searchRef} className="relative">
            <form onSubmit={handleSearchSubmit}>
              <div className="relative">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--fm-brown-secondary)" }}
                />
                <input
                  type="text"
                  placeholder="Search furniture..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchOpen(true)}
                  className="pl-8 pr-4 py-1.5 text-xs rounded-full w-52 outline-none transition-all focus:w-64 font-sans"
                  style={{
                    backgroundColor: "var(--fm-beige)",
                    color: "var(--fm-brown-primary)",
                    border: "1px solid var(--fm-border)",
                  }}
                  data-ocid="nav.search_input"
                />
              </div>
            </form>
            {searchOpen && searchResults.length > 0 && (
              <div
                className="absolute right-0 top-10 w-72 rounded-lg shadow-card-hover overflow-hidden z-50"
                style={{
                  backgroundColor: "var(--fm-background)",
                  border: "1px solid var(--fm-border)",
                }}
              >
                {searchResults.map((p) => (
                  <Link
                    key={p.id}
                    to="/product/$id"
                    params={{ id: String(p.id) }}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-fm-beige transition-colors"
                    onClick={() => {
                      setSearchQuery("");
                      setSearchOpen(false);
                    }}
                    data-ocid="nav.link"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-10 h-10 object-cover rounded"
                    />
                    <div>
                      <p
                        className="text-xs font-semibold"
                        style={{ color: "var(--fm-brown-primary)" }}
                      >
                        {p.name}
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: "var(--fm-gold)" }}
                      >{`\u20B9${p.price.toLocaleString("en-IN")}`}</p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-b shadow-nav"
          style={{
            backgroundColor: "var(--fm-background)",
            borderColor: "var(--fm-border)",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) =>
              link.anchor ? (
                <a
                  key={link.label}
                  href={link.to}
                  onClick={(e) => handleAnchorClick(e, link.anchorId!)}
                  className={mobileNavLinkClass}
                  style={{
                    color: "var(--fm-brown-primary)",
                    borderColor: "var(--fm-border)",
                  }}
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  to={link.to}
                  className={mobileNavLinkClass}
                  style={{
                    color: "var(--fm-brown-primary)",
                    borderColor: "var(--fm-border)",
                  }}
                  data-ocid="nav.link"
                >
                  {link.label}
                </Link>
              ),
            )}

            {/* Mobile: Auth */}
            {isAuthenticated ? (
              <>
                <span
                  className="flex items-center gap-2 text-sm font-sans py-2 border-b"
                  style={{
                    color: "var(--fm-brown-secondary)",
                    borderColor: "var(--fm-border)",
                  }}
                  data-ocid="nav.account_display"
                >
                  <User size={14} />
                  {user?.email ?? ""}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="flex items-center gap-2 text-sm font-sans font-medium uppercase tracking-wider py-2"
                  style={{ color: "var(--fm-espresso)" }}
                  data-ocid="nav.logout_button"
                >
                  <LogOut size={14} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="text-left text-sm font-sans font-medium uppercase tracking-wider py-2 border-b"
                  style={{
                    color: "var(--fm-brown-primary)",
                    borderColor: "var(--fm-border)",
                  }}
                  data-ocid="nav.login_button"
                >
                  Login / Sign Up
                </Link>
                <Link
                  to="/seller-login"
                  className="flex items-center gap-2 text-sm font-sans font-medium uppercase tracking-wider py-2"
                  style={{ color: "var(--fm-gold)" }}
                  data-ocid="nav.seller_login_button"
                >
                  <Store size={14} />
                  Seller Login
                </Link>
              </>
            )}

            <form onSubmit={handleSearchSubmit} className="pt-2">
              <div className="relative">
                <Search
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: "var(--fm-brown-secondary)" }}
                />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-4 py-2 text-sm rounded-full outline-none font-sans"
                  style={{
                    backgroundColor: "var(--fm-beige)",
                    color: "var(--fm-brown-primary)",
                    border: "1px solid var(--fm-border)",
                  }}
                  data-ocid="nav.search_input"
                />
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
