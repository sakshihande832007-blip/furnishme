import { Link } from "@tanstack/react-router";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import type { Product } from "../data/products";
import { formatPrice, getDiscount } from "../data/products";

interface Props {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 1 }: Props) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const discount = getDiscount(product.price, product.originalPrice);
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product);
    toast(wishlisted ? "Removed from wishlist" : "Added to wishlist");
  };

  return (
    <Link
      to="/product/$id"
      params={{ id: String(product.id) }}
      className="product-card group block bg-white rounded-xl overflow-hidden"
      style={{ border: "1px solid var(--fm-border)" }}
      data-ocid={`product.item.${index}`}
    >
      <div
        className="relative overflow-hidden bg-gray-50"
        style={{ paddingBottom: "83%" }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          <span
            className="text-white text-xs font-sans font-semibold px-2 py-0.5 rounded"
            style={{ backgroundColor: "var(--fm-espresso)", fontSize: "10px" }}
          >
            {product.badge}
          </span>
          <span
            className="text-white text-xs font-sans font-semibold px-2 py-0.5 rounded"
            style={{ backgroundColor: "var(--fm-gold)", fontSize: "10px" }}
          >
            -{discount}% OFF
          </span>
        </div>
        <button
          type="button"
          onClick={handleWishlist}
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-sm"
          style={{
            backgroundColor: "white",
            color: wishlisted ? "#C6A15A" : "#7A6A5D",
          }}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          data-ocid={`product.toggle.${index}`}
        >
          <Heart size={15} fill={wishlisted ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="p-4">
        <p
          className="text-xs font-sans uppercase tracking-widest mb-1"
          style={{ color: "var(--fm-gold)" }}
        >
          {product.category}
        </p>
        <h3
          className="font-serif text-sm font-semibold mb-2 line-clamp-1"
          style={{ color: "var(--fm-brown-primary)" }}
        >
          {product.name}
        </h3>
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                size={11}
                fill={s <= Math.floor(product.rating) ? "#C6A15A" : "none"}
                style={{ color: "#C6A15A" }}
              />
            ))}
          </div>
          <span
            className="text-xs"
            style={{ color: "var(--fm-brown-secondary)" }}
          >
            ({product.reviews})
          </span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span
              className="font-sans font-bold text-sm"
              style={{ color: "var(--fm-brown-primary)" }}
            >
              {formatPrice(product.price)}
            </span>
            <span
              className="ml-2 text-xs line-through"
              style={{ color: "var(--fm-brown-secondary)" }}
            >
              {formatPrice(product.originalPrice)}
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          className="mt-3 w-full py-2 rounded flex items-center justify-center gap-2 text-xs btn-espresso"
          data-ocid={`product.primary_button.${index}`}
        >
          <ShoppingCart size={13} />
          Add to Cart
        </button>
      </div>
    </Link>
  );
}
