import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  ChevronRight,
  Heart,
  ShoppingCart,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { formatPrice, getDiscount, products } from "../data/products";

export default function ProductDetail() {
  const { id } = useParams({ strict: false }) as { id: string };
  const product = products.find((p) => p.id === Number(id));
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  if (!product) {
    return (
      <main
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "var(--fm-background)" }}
      >
        <div className="text-center">
          <p
            className="font-serif text-3xl mb-4"
            style={{ color: "var(--fm-brown-primary)" }}
          >
            Product Not Found
          </p>
          <Link
            to="/shop"
            className="text-sm underline"
            style={{ color: "var(--fm-gold)" }}
            search={{ q: undefined, category: undefined, filter: undefined }}
          >
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  const discount = getDiscount(product.price, product.originalPrice);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  const wishlisted = isWishlisted(product.id);

  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: "var(--fm-background)" }}
    >
      <div
        className="py-4 border-b"
        style={{ borderColor: "var(--fm-border)" }}
      >
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 text-xs"
          style={{ color: "var(--fm-brown-secondary)" }}
        >
          <Link
            to="/"
            style={{ color: "var(--fm-brown-secondary)" }}
            data-ocid="product.link"
          >
            Home
          </Link>
          <ChevronRight size={12} />
          <Link
            to="/shop"
            style={{ color: "var(--fm-brown-secondary)" }}
            data-ocid="product.link"
            search={{ q: undefined, category: undefined, filter: undefined }}
          >
            Shop
          </Link>
          <ChevronRight size={12} />
          <span style={{ color: "var(--fm-brown-primary)" }}>
            {product.name}
          </span>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm mb-8"
          style={{ color: "var(--fm-brown-secondary)" }}
          data-ocid="product.link"
          search={{ q: undefined, category: undefined, filter: undefined }}
        >
          <ArrowLeft size={16} /> Back to Shop
        </Link>
        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden bg-white"
            style={{ border: "1px solid var(--fm-border)" }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full object-cover"
              style={{ aspectRatio: "1.2" }}
            />
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              <span
                className="text-white text-xs font-semibold px-3 py-1 rounded"
                style={{
                  backgroundColor: "var(--fm-espresso)",
                  fontSize: "11px",
                }}
              >
                {product.badge}
              </span>
              <span
                className="text-white text-xs font-semibold px-3 py-1 rounded"
                style={{ backgroundColor: "var(--fm-gold)", fontSize: "11px" }}
              >
                -{discount}% OFF
              </span>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="section-title mb-3">{product.category}</p>
            <h1
              className="font-serif text-3xl font-bold mb-4"
              style={{ color: "var(--fm-brown-primary)" }}
            >
              {product.name}
            </h1>
            <div className="flex items-center gap-3 mb-5">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    size={15}
                    fill={s <= Math.floor(product.rating) ? "#C6A15A" : "none"}
                    style={{ color: "#C6A15A" }}
                  />
                ))}
              </div>
              <span
                className="font-semibold text-sm"
                style={{ color: "var(--fm-brown-primary)" }}
              >
                {product.rating}
              </span>
              <span
                className="text-sm"
                style={{ color: "var(--fm-brown-secondary)" }}
              >
                ({product.reviews} reviews)
              </span>
            </div>
            <div
              className="flex items-center gap-4 mb-6 pb-6"
              style={{ borderBottom: "1px solid var(--fm-border)" }}
            >
              <span
                className="font-serif text-3xl font-bold"
                style={{ color: "var(--fm-brown-primary)" }}
              >
                {formatPrice(product.price)}
              </span>
              <span
                className="text-lg line-through"
                style={{ color: "var(--fm-brown-secondary)" }}
              >
                {formatPrice(product.originalPrice)}
              </span>
              <span
                className="text-xs font-semibold px-2 py-1 rounded"
                style={{
                  backgroundColor: "rgba(198,161,90,0.15)",
                  color: "var(--fm-gold)",
                }}
              >
                {discount}% Savings
              </span>
            </div>
            <p
              className="text-sm leading-relaxed mb-8"
              style={{ color: "var(--fm-brown-secondary)" }}
            >
              {product.description}
            </p>
            <div className="flex gap-3 mb-6">
              <button
                type="button"
                onClick={() => {
                  addToCart(product);
                  toast.success(`${product.name} added to cart!`);
                }}
                className="flex-1 py-3.5 rounded flex items-center justify-center gap-2 text-sm btn-espresso"
                data-ocid="product.primary_button"
              >
                <ShoppingCart size={16} /> Add to Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  toggleWishlist(product);
                  toast(
                    wishlisted ? "Removed from wishlist" : "Added to wishlist",
                  );
                }}
                className="w-14 rounded flex items-center justify-center transition-all"
                style={{
                  border: "1.5px solid var(--fm-border)",
                  backgroundColor: wishlisted
                    ? "rgba(198,161,90,0.1)"
                    : "white",
                  color: wishlisted
                    ? "var(--fm-gold)"
                    : "var(--fm-brown-secondary)",
                }}
                aria-label="Wishlist"
                data-ocid="product.toggle"
              >
                <Heart size={18} fill={wishlisted ? "currentColor" : "none"} />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {(
                [
                  ["Free Delivery", "Orders above \u20B925k"],
                  ["Easy Returns", "30-day policy"],
                  ["Warranty", "1 Year Included"],
                ] as [string, string][]
              ).map(([title, sub]) => (
                <div
                  key={title}
                  className="p-3 rounded-xl text-center"
                  style={{
                    backgroundColor: "var(--fm-beige)",
                    border: "1px solid var(--fm-border)",
                  }}
                >
                  <p
                    className="text-xs font-semibold"
                    style={{ color: "var(--fm-brown-primary)" }}
                  >
                    {title}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "var(--fm-brown-secondary)" }}
                  >
                    {sub}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
        {related.length > 0 && (
          <section className="mt-20" data-ocid="product.section">
            <div className="text-center mb-10">
              <p className="section-title mb-2">You Might Also Like</p>
              <h2
                className="font-serif text-2xl font-bold"
                style={{ color: "var(--fm-brown-primary)" }}
              >
                Related Products
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i + 1} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
