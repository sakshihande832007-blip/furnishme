import { Link } from "@tanstack/react-router";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";

const socialLinks = [
  { Icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { Icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { Icon: Twitter, href: "https://twitter.com", label: "Twitter" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const utm = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer
      style={{
        backgroundColor: "var(--fm-beige)",
        borderTop: "1px solid var(--fm-border)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <p
              className="font-serif text-2xl font-bold mb-3"
              style={{ color: "var(--fm-brown-primary)" }}
            >
              Furnish<span style={{ color: "var(--fm-gold)" }}>Me</span>
            </p>
            <p
              className="text-sm leading-relaxed mb-5"
              style={{ color: "var(--fm-brown-secondary)" }}
            >
              Crafting comfort and defining luxury for modern Indian homes since
              2020.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
                  style={{
                    backgroundColor: "white",
                    color: "var(--fm-brown-secondary)",
                    border: "1px solid var(--fm-border)",
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4
              className="font-sans text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: "var(--fm-brown-primary)" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {(
                [
                  ["Home", "/"],
                  ["Shop", "/shop"],
                  ["New Arrivals", "/shop"],
                  ["Contact", "/contact"],
                ] as [string, string][]
              ).map(([label, to]) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-sm transition-colors hover:text-fm-gold"
                    style={{ color: "var(--fm-brown-secondary)" }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4
              className="font-sans text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: "var(--fm-brown-primary)" }}
            >
              Categories
            </h4>
            <ul className="space-y-2.5">
              {["Sofa", "Bed", "Chair", "Table", "Wardrobe"].map((cat) => (
                <li key={cat}>
                  <Link
                    to="/shop"
                    className="text-sm transition-colors hover:text-fm-gold"
                    style={{ color: "var(--fm-brown-secondary)" }}
                    search={{
                      q: undefined,
                      category: undefined,
                      filter: undefined,
                    }}
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4
              className="font-sans text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: "var(--fm-brown-primary)" }}
            >
              Contact Us
            </h4>
            <ul className="space-y-3 mb-6">
              <li
                className="flex items-start gap-2 text-sm"
                style={{ color: "var(--fm-brown-secondary)" }}
              >
                <MapPin
                  size={14}
                  className="mt-0.5 shrink-0"
                  style={{ color: "var(--fm-gold)" }}
                />
                123 Furniture Lane, Mumbai 400001
              </li>
              <li
                className="flex items-center gap-2 text-sm"
                style={{ color: "var(--fm-brown-secondary)" }}
              >
                <Phone size={14} style={{ color: "var(--fm-gold)" }} />
                +91 98765 43210
              </li>
              <li
                className="flex items-center gap-2 text-sm"
                style={{ color: "var(--fm-brown-secondary)" }}
              >
                <Mail size={14} style={{ color: "var(--fm-gold)" }} />
                hello@furnishme.in
              </li>
            </ul>
            <p
              className="text-xs font-sans font-semibold uppercase tracking-wider mb-2"
              style={{ color: "var(--fm-brown-primary)" }}
            >
              Newsletter
            </p>
            <form
              className="flex gap-2"
              onSubmit={(e) => e.preventDefault()}
              data-ocid="newsletter.panel"
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-3 py-2 text-xs rounded outline-none font-sans"
                style={{
                  backgroundColor: "white",
                  border: "1px solid var(--fm-border)",
                  color: "var(--fm-brown-primary)",
                }}
                data-ocid="newsletter.input"
              />
              <button
                type="submit"
                className="px-3 py-2 rounded text-xs btn-espresso shrink-0"
                data-ocid="newsletter.submit_button"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div
          className="pt-8"
          style={{ borderTop: "1px solid var(--fm-border)" }}
        >
          <p
            className="text-center text-xs"
            style={{ color: "var(--fm-brown-secondary)" }}
          >
            © {year} FurnishMe. All rights reserved. Built with ❤️ using{" "}
            <a
              href={utm}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-fm-gold"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
