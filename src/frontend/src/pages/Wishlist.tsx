import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { formatPrice, getDiscount } from "../data/products";

export default function Wishlist() {
  const { items, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: "var(--fm-background)" }}
    >
      <div
        className="py-10 text-center"
        style={{
          backgroundColor: "var(--fm-beige)",
          borderBottom: "1px solid var(--fm-border)",
        }}
      >
        <h1
          className="font-serif text-3xl font-bold"
          style={{ color: "var(--fm-brown-primary)" }}
        >
          My Wishlist
        </h1>
        <p
          className="text-sm mt-1"
          style={{ color: "var(--fm-brown-secondary)" }}
        >
          {items.length} saved item{items.length !== 1 ? "s" : ""}
        </p>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {items.length === 0 ? (
          <div className="text-center py-20" data-ocid="wishlist.empty_state">
            <Heart
              size={64}
              className="mx-auto mb-6 opacity-20"
              style={{ color: "var(--fm-brown-secondary)" }}
            />
            <h2
              className="font-serif text-2xl font-bold mb-2"
              style={{ color: "var(--fm-brown-primary)" }}
            >
              Your Wishlist is Empty
            </h2>
            <p
              className="text-sm mb-8"
              style={{ color: "var(--fm-brown-secondary)" }}
            >
              Save items you love and shop them later
            </p>
            <Link
              to="/shop"
              className="px-8 py-3 rounded text-sm btn-espresso"
              data-ocid="wishlist.primary_button"
              search={{ q: undefined, category: undefined, filter: undefined }}
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5"
            data-ocid="wishlist.list"
          >
            {items.map((product, i) => {
              const discount = getDiscount(
                product.price,
                product.originalPrice,
              );
              return (
                <div
                  key={product.id}
                  className="product-card bg-white rounded-xl overflow-hidden"
                  style={{ border: "1px solid var(--fm-border)" }}
                  data-ocid={`wishlist.item.${i + 1}`}
                >
                  <Link
                    to="/product/$id"
                    params={{ id: String(product.id) }}
                    className="block relative"
                    style={{
                      paddingBottom: "83%",
                      overflow: "hidden",
                      position: "relative",
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <span
                      className="absolute top-3 left-3 text-white text-xs font-semibold px-2 py-0.5 rounded"
                      style={{
                        backgroundColor: "var(--fm-gold)",
                        fontSize: "10px",
                      }}
                    >
                      -{discount}%
                    </span>
                  </Link>
                  <div className="p-4">
                    <p
                      className="text-xs font-sans uppercase tracking-widest mb-1"
                      style={{ color: "var(--fm-gold)" }}
                    >
                      {product.category}
                    </p>
                    <p
                      className="font-serif text-sm font-semibold mb-2 line-clamp-1"
                      style={{ color: "var(--fm-brown-primary)" }}
                    >
                      {product.name}
                    </p>
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className="font-bold text-sm"
                        style={{ color: "var(--fm-brown-primary)" }}
                      >
                        {formatPrice(product.price)}
                      </span>
                      <span
                        className="text-xs line-through"
                        style={{ color: "var(--fm-brown-secondary)" }}
                      >
                        {formatPrice(product.originalPrice)}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(product);
                          toast.success("Added to cart!");
                        }}
                        className="flex-1 py-2 rounded text-xs btn-espresso"
                        data-ocid={`wishlist.primary_button.${i + 1}`}
                      >
                        Add to Cart
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          toggleWishlist(product);
                          toast("Removed from wishlist");
                        }}
                        className="w-9 rounded flex items-center justify-center"
                        style={{
                          border: "1px solid var(--fm-border)",
                          color: "var(--fm-gold)",
                        }}
                        data-ocid={`wishlist.delete_button.${i + 1}`}
                      >
                        <Heart size={14} fill="currentColor" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
