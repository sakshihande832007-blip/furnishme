import { Link, useNavigate } from "@tanstack/react-router";
import { LogIn, Store } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useAuth } from "../context/AuthContext";

export default function SellerLogin() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/" });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter your seller email and password.");
      return;
    }

    setIsLoading(true);
    try {
      await login(email.trim(), password);
      toast.success("Seller login successful! Welcome to your portal.");
      navigate({ to: "/" });
    } catch {
      setError("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main
      className="min-h-screen flex items-center justify-center py-16 px-4"
      style={{ backgroundColor: "var(--fm-beige)" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div
          className="p-8 rounded-2xl"
          style={{
            backgroundColor: "white",
            border: "1px solid var(--fm-border)",
          }}
        >
          {/* Seller Portal Badge */}
          <div className="text-center mb-2">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-sans font-semibold uppercase tracking-widest"
              style={{
                backgroundColor: "var(--fm-beige)",
                color: "var(--fm-gold)",
                border: "1px solid var(--fm-gold)",
              }}
            >
              <Store size={11} />
              Seller Portal
            </span>
          </div>

          <Link to="/" className="block text-center mb-6 mt-3">
            <span
              className="font-serif text-2xl font-bold"
              style={{ color: "var(--fm-brown-primary)" }}
            >
              Furnish<span style={{ color: "var(--fm-gold)" }}>Me</span>
            </span>
          </Link>

          <div className="text-center mb-8">
            <h1
              className="font-serif text-xl font-bold mb-2"
              style={{ color: "var(--fm-brown-primary)" }}
            >
              Seller Sign In
            </h1>
            <p
              className="text-xs font-sans"
              style={{ color: "var(--fm-brown-secondary)" }}
            >
              Access your seller dashboard to manage listings.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="seller-email"
                className="text-xs font-sans font-semibold uppercase tracking-wider"
                style={{ color: "var(--fm-brown-secondary)" }}
              >
                Seller Email
              </label>
              <input
                id="seller-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seller@example.com"
                className="px-4 py-2.5 text-sm rounded-lg outline-none font-sans transition-all"
                style={{
                  backgroundColor: "var(--fm-beige)",
                  color: "var(--fm-brown-primary)",
                  border: "1px solid var(--fm-border)",
                }}
                data-ocid="seller_login.email_input"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="seller-password"
                className="text-xs font-sans font-semibold uppercase tracking-wider"
                style={{ color: "var(--fm-brown-secondary)" }}
              >
                Password
              </label>
              <input
                id="seller-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="px-4 py-2.5 text-sm rounded-lg outline-none font-sans transition-all"
                style={{
                  backgroundColor: "var(--fm-beige)",
                  color: "var(--fm-brown-primary)",
                  border: "1px solid var(--fm-border)",
                }}
                data-ocid="seller_login.password_input"
              />
            </div>

            {error && (
              <p
                className="text-xs font-sans rounded-lg px-3 py-2"
                style={{
                  color: "#c0392b",
                  backgroundColor: "#fdf0ed",
                  border: "1px solid #f5b7b1",
                }}
                data-ocid="seller_login.error_message"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 rounded-lg text-sm font-sans font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all disabled:opacity-60 mt-2"
              style={{ backgroundColor: "var(--fm-gold)", color: "white" }}
              data-ocid="seller_login.submit_button"
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  <LogIn size={16} />
                  Sign In as Seller
                </>
              )}
            </button>
          </form>

          <p
            className="text-center text-xs mt-6"
            style={{ color: "var(--fm-brown-secondary)" }}
          >
            Are you a customer?{" "}
            <Link
              to="/login"
              className="underline font-semibold"
              style={{ color: "var(--fm-gold)" }}
              data-ocid="seller_login.link"
            >
              Login here
            </Link>
          </p>
        </div>
      </motion.div>
    </main>
  );
}
