import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../data/products";

export default function Cart() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } =
    useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <main
        className="min-h-[70vh] flex flex-col items-center justify-center"
        style={{ backgroundColor: "var(--fm-background)" }}
      >
        <div className="text-center" data-ocid="cart.empty_state">
          <ShoppingBag
            size={64}
            className="mx-auto mb-6 opacity-30"
            style={{ color: "var(--fm-brown-secondary)" }}
          />
          <h2
            className="font-serif text-2xl font-bold mb-2"
            style={{ color: "var(--fm-brown-primary)" }}
          >
            Your Cart is Empty
          </h2>
          <p
            className="text-sm mb-8"
            style={{ color: "var(--fm-brown-secondary)" }}
          >
            Discover our premium furniture collection
          </p>
          <Link
            to="/shop"
            className="px-8 py-3 rounded text-sm btn-espresso"
            data-ocid="cart.primary_button"
            search={{ q: undefined, category: undefined, filter: undefined }}
          >
            Shop Now
          </Link>
        </div>
      </main>
    );
  }

  const shipping = totalPrice >= 25000 ? 0 : 1499;
  const tax = Math.round(totalPrice * 0.18);
  const total = totalPrice + shipping + tax;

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
          Shopping Cart
        </h1>
        <p
          className="text-sm mt-1"
          style={{ color: "var(--fm-brown-secondary)" }}
        >
          {items.length} item{items.length !== 1 ? "s" : ""} in your cart
        </p>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm mb-8"
          style={{ color: "var(--fm-brown-secondary)" }}
          data-ocid="cart.link"
          search={{ q: undefined, category: undefined, filter: undefined }}
        >
          <ArrowLeft size={16} /> Continue Shopping
        </Link>
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 space-y-4" data-ocid="cart.list">
            {items.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-5 p-5 rounded-xl bg-white"
                style={{ border: "1px solid var(--fm-border)" }}
                data-ocid={`cart.item.${i + 1}`}
              >
                <Link to="/product/$id" params={{ id: String(item.id) }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                    style={{ border: "1px solid var(--fm-border)" }}
                  />
                </Link>
                <div className="flex-1">
                  <p
                    className="text-xs font-sans uppercase tracking-widest mb-0.5"
                    style={{ color: "var(--fm-gold)" }}
                  >
                    {item.category}
                  </p>
                  <p
                    className="font-serif font-semibold text-sm mb-3"
                    style={{ color: "var(--fm-brown-primary)" }}
                  >
                    {item.name}
                  </p>
                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="w-7 h-7 rounded flex items-center justify-center"
                        style={{
                          backgroundColor: "var(--fm-beige)",
                          border: "1px solid var(--fm-border)",
                        }}
                        data-ocid={`cart.secondary_button.${i + 1}`}
                      >
                        <Minus size={12} />
                      </button>
                      <span
                        className="w-8 text-center text-sm font-semibold"
                        style={{ color: "var(--fm-brown-primary)" }}
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="w-7 h-7 rounded flex items-center justify-center"
                        style={{
                          backgroundColor: "var(--fm-beige)",
                          border: "1px solid var(--fm-border)",
                        }}
                        data-ocid={`cart.secondary_button.${i + 1}`}
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span
                        className="font-sans font-bold text-sm"
                        style={{ color: "var(--fm-brown-primary)" }}
                      >
                        {formatPrice(item.price * item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          removeFromCart(item.id);
                          toast("Item removed");
                        }}
                        className="p-1.5 rounded hover:bg-red-50"
                        style={{ color: "#7A6A5D" }}
                        aria-label="Remove"
                        data-ocid={`cart.delete_button.${i + 1}`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            <button
              type="button"
              onClick={() => {
                clearCart();
                toast("Cart cleared");
              }}
              className="text-xs font-sans underline"
              style={{ color: "var(--fm-brown-secondary)" }}
              data-ocid="cart.delete_button"
            >
              Clear Cart
            </button>
          </div>
          <div className="lg:w-80 shrink-0" data-ocid="cart.card">
            <div
              className="p-7 rounded-2xl sticky top-24"
              style={{
                backgroundColor: "var(--fm-beige)",
                border: "1px solid var(--fm-border)",
              }}
            >
              <h3
                className="font-serif text-lg font-bold mb-6"
                style={{ color: "var(--fm-brown-primary)" }}
              >
                Order Summary
              </h3>
              <div className="space-y-3 mb-6">
                {(
                  [
                    ["Subtotal", formatPrice(totalPrice)],
                    [
                      "Shipping",
                      shipping === 0 ? "FREE" : formatPrice(shipping),
                    ],
                    ["GST (18%)", formatPrice(tax)],
                  ] as [string, string][]
                ).map(([label, val]) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span style={{ color: "var(--fm-brown-secondary)" }}>
                      {label}
                    </span>
                    <span
                      style={{
                        color:
                          label === "Shipping" && val === "FREE"
                            ? "#5a8a5a"
                            : "var(--fm-brown-primary)",
                        fontWeight: 600,
                      }}
                    >
                      {val}
                    </span>
                  </div>
                ))}
                <div
                  className="h-px"
                  style={{ backgroundColor: "var(--fm-border)" }}
                />
                <div className="flex justify-between">
                  <span
                    className="font-serif font-bold"
                    style={{ color: "var(--fm-brown-primary)" }}
                  >
                    Total
                  </span>
                  <span
                    className="font-serif font-bold text-lg"
                    style={{ color: "var(--fm-brown-primary)" }}
                  >
                    {formatPrice(total)}
                  </span>
                </div>
              </div>
              {shipping === 0 && (
                <p
                  className="text-xs mb-5 text-center px-2 py-2 rounded"
                  style={{
                    backgroundColor: "rgba(198,161,90,0.15)",
                    color: "var(--fm-gold)",
                  }}
                >
                  \uD83C\uDF89 You qualify for free shipping!
                </p>
              )}
              <button
                type="button"
                onClick={() => {
                  toast.success("Checkout coming soon! \uD83D\uDED2");
                }}
                className="w-full py-3.5 rounded text-sm btn-espresso mb-3"
                data-ocid="cart.submit_button"
              >
                Proceed to Checkout
              </button>
              <button
                type="button"
                onClick={() =>
                  navigate({
                    to: "/shop",
                    search: {
                      q: undefined,
                      category: undefined,
                      filter: undefined,
                    },
                  })
                }
                className="w-full py-3 rounded text-xs btn-outline-espresso"
                data-ocid="cart.secondary_button"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
