import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronRight, Star } from "lucide-react";
import { motion } from "motion/react";

const categories = [
  { label: "Seating Furniture", icon: "🛋️", desc: "Sofas & Chairs" },
  { label: "Bedroom Furniture", icon: "🛏️", desc: "Restful Sleep" },
  { label: "Living Room Furniture", icon: "🪴", desc: "Cozy & Stylish" },
  { label: "Dining Room Furniture", icon: "🍽️", desc: "Dine & Gather" },
  { label: "Storage Furniture", icon: "🗄️", desc: "Organized Spaces" },
  { label: "Office Furniture", icon: "💼", desc: "Work in Comfort" },
  { label: "Outdoor Furniture", icon: "🌿", desc: "Garden & Patio" },
  { label: "Study Furniture", icon: "📚", desc: "Learn & Create" },
  { label: "Kids Furniture", icon: "🎨", desc: "Fun & Safe" },
  { label: "Decor / Utility Furniture", icon: "✨", desc: "Style & Function" },
];

const newArrivals = [
  {
    img: "/assets/generated/new-arrival-bed.dim_600x450.jpg",
    title: "Luxe King Bed",
    tagline: "Sleep in Royal Comfort",
  },
  {
    img: "/assets/generated/new-arrival-sofa.dim_600x450.jpg",
    title: "Oslo Modular Sofa",
    tagline: "Lounge in Pure Elegance",
  },
  {
    img: "/assets/generated/new-arrival-dining-table.dim_600x450.jpg",
    title: "Marble Dining Table",
    tagline: "Gather Around in Style",
  },
];

const darkCollections = [
  {
    img: "/assets/generated/collection-dark-living.dim_600x400.jpg",
    title: "Living Room",
    category: "Living Room Furniture",
  },
  {
    img: "/assets/generated/collection-dark-dining.dim_600x400.jpg",
    title: "Dining Room",
    category: "Dining Room Furniture",
  },
  {
    img: "/assets/generated/collection-dark-bedroom.dim_600x400.jpg",
    title: "Bedroom",
    category: "Bedroom Furniture",
  },
];

const reviews = [
  {
    name: "Priya Sharma",
    location: "Mumbai",
    rating: 5,
    text: "The Oslo Sofa completely transformed my living room. Exceptional quality and delivered within 5 days!",
    initials: "PS",
  },
  {
    name: "Arjun Mehta",
    location: "Bangalore",
    rating: 5,
    text: "Luxe King Bed is worth every rupee. The craftsmanship is impeccable — I've never slept better.",
    initials: "AM",
  },
  {
    name: "Kavya Reddy",
    location: "Hyderabad",
    rating: 5,
    text: "FurnishMe's customer service is top-notch. The Velvet Chair is stunning and the delivery was seamless.",
    initials: "KR",
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <main>
      {/* Hero */}
      <section
        className="relative h-[420px] sm:h-[540px] lg:h-[620px] overflow-hidden"
        data-ocid="hero.section"
      >
        <img
          src="/assets/generated/hero-banner.dim_1400x600.jpg"
          alt="Luxury furniture"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(59,42,31,0.7) 0%, rgba(59,42,31,0.3) 60%, transparent 100%)",
          }}
        />
        <div className="absolute inset-0 flex flex-col justify-center px-8 sm:px-16 lg:px-24 max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="section-title mb-4"
            style={{ color: "var(--fm-gold)" }}
          >
            Premium Furniture &#x2022; India
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4"
            style={{ color: "#FAF7F1" }}
          >
            Crafting Comfort,
            <br />
            Defining Luxury.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base mb-8"
            style={{ color: "rgba(250,247,241,0.85)" }}
          >
            Handcrafted furniture for modern Indian homes. Free delivery on
            orders above ₹25,000.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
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
              className="px-8 py-3 rounded text-sm btn-espresso shadow-lg"
              data-ocid="hero.primary_button"
            >
              Shop Now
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
              className="px-8 py-3 rounded text-sm font-sans font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: "transparent",
                border: "1.5px solid rgba(250,247,241,0.8)",
                color: "#FAF7F1",
              }}
              data-ocid="hero.secondary_button"
            >
              View Collections
            </button>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section
        className="py-8"
        style={{ backgroundColor: "var(--fm-beige)" }}
        data-ocid="category.section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
            {categories.map((cat, i) => (
              <motion.button
                key={cat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                viewport={{ once: true }}
                onClick={() =>
                  navigate({
                    to: "/shop",
                    search: {
                      q: undefined,
                      category: cat.label,
                      filter: undefined,
                    },
                  })
                }
                className="flex flex-col items-center gap-2 p-3 sm:p-4 rounded-xl transition-all hover:shadow-card"
                style={{
                  backgroundColor: "white",
                  border: "1px solid var(--fm-border)",
                }}
                data-ocid={`category.button.${i + 1}`}
              >
                <span className="text-2xl sm:text-3xl">{cat.icon}</span>
                <span
                  className="font-serif text-xs sm:text-sm font-semibold text-center leading-tight"
                  style={{ color: "var(--fm-brown-primary)" }}
                >
                  {cat.label}
                </span>
                <span
                  className="hidden sm:block text-xs text-center"
                  style={{ color: "var(--fm-brown-secondary)" }}
                >
                  {cat.desc}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section
        id="new-arrivals"
        className="py-16 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: "#1a1410" }}
        data-ocid="new_arrivals.section"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p
              className="section-title mb-2"
              style={{ color: "var(--fm-gold)" }}
            >
              Freshly Curated
            </p>
            <h2 className="font-serif text-3xl font-bold text-white">
              New Arrivals
            </h2>
            <div
              className="mx-auto mt-4 w-12 h-0.5"
              style={{ backgroundColor: "var(--fm-gold)" }}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {newArrivals.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative h-64 sm:h-72 rounded-xl overflow-hidden group cursor-pointer"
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
                data-ocid={`new_arrivals.item.${i + 1}`}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(10,7,5,0.8) 0%, rgba(10,7,5,0.2) 60%, transparent 100%)",
                  }}
                />
                <div className="absolute bottom-5 left-5">
                  <h3 className="font-serif text-xl font-bold text-white mb-1">
                    {item.title}
                  </h3>
                  <span
                    className="text-xs font-sans font-semibold uppercase tracking-wider"
                    style={{ color: "var(--fm-gold)" }}
                  >
                    {item.tagline}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-3 rounded text-sm font-sans font-semibold uppercase tracking-wider"
              style={{
                border: "1.5px solid var(--fm-gold)",
                color: "var(--fm-gold)",
                backgroundColor: "transparent",
              }}
              data-ocid="new_arrivals.link"
              search={{ q: undefined, category: undefined, filter: undefined }}
            >
              View All Products <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Collections — Premium Dark Theme */}
      <section
        id="collections"
        className="py-20 px-4 sm:px-6 lg:px-8"
        style={{ backgroundColor: "#1a1410" }}
        data-ocid="collections.section"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p
              className="section-title mb-2"
              style={{ color: "var(--fm-gold)" }}
            >
              Explore The World Of
            </p>
            <h2 className="font-serif text-3xl font-bold text-white">
              Our Collections
            </h2>
            <div
              className="mx-auto mt-4 w-12 h-0.5"
              style={{ backgroundColor: "var(--fm-gold)" }}
            />
          </div>

          {/* ASTRA Large Banner */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative h-80 sm:h-96 rounded-2xl overflow-hidden group cursor-pointer mb-6"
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
            data-ocid="collections.card.1"
          >
            <img
              src="/assets/generated/astra-collection-banner.dim_1200x500.jpg"
              alt="ASTRA Collection"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, rgba(10,7,5,0.85) 0%, rgba(10,7,5,0.4) 50%, transparent 100%)",
              }}
            />
            <div className="absolute bottom-8 left-8">
              <p
                className="text-xs font-sans font-semibold uppercase tracking-widest mb-2"
                style={{ color: "var(--fm-gold)" }}
              >
                ASTRA Collection
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-2">
                Define Your Space
              </h3>
              <p
                className="text-sm mb-5"
                style={{ color: "rgba(250,247,241,0.75)" }}
              >
                Premium furniture crafted for the discerning eye
              </p>
              <span
                className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-wider px-6 py-2.5 rounded"
                style={{
                  border: "1.5px solid var(--fm-gold)",
                  color: "var(--fm-gold)",
                  backgroundColor: "transparent",
                }}
              >
                Explore Collection <ChevronRight size={12} />
              </span>
            </div>
          </motion.div>

          {/* 3 Smaller Category Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {darkCollections.map((col, i) => (
              <motion.div
                key={col.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                viewport={{ once: true }}
                className="relative h-48 sm:h-56 rounded-xl overflow-hidden group cursor-pointer"
                onClick={() =>
                  navigate({
                    to: "/shop",
                    search: {
                      q: undefined,
                      category: col.category,
                      filter: undefined,
                    },
                  })
                }
                data-ocid={`collections.card.${i + 2}`}
              >
                <img
                  src={col.img}
                  alt={col.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(10,7,5,0.8) 0%, rgba(10,7,5,0.2) 60%, transparent 100%)",
                  }}
                />
                <div className="absolute bottom-5 left-5">
                  <h3 className="font-serif text-xl font-bold text-white mb-1">
                    {col.title}
                  </h3>
                  <span
                    className="text-xs font-sans font-semibold uppercase tracking-wider"
                    style={{ color: "var(--fm-gold)" }}
                  >
                    Shop Now →
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section
        className="py-16 px-4 sm:px-6 lg:px-8"
        data-ocid="reviews.section"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p className="section-title mb-2">What Our Customers Say</p>
            <h2
              className="font-serif text-3xl font-bold"
              style={{ color: "var(--fm-brown-primary)" }}
            >
              Customer Reviews
            </h2>
            <div
              className="mx-auto mt-4 w-12 h-0.5"
              style={{ backgroundColor: "var(--fm-gold)" }}
            />
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-7 rounded-2xl"
                style={{
                  backgroundColor: "var(--fm-beige)",
                  border: "1px solid var(--fm-border)",
                }}
                data-ocid={`reviews.item.${i + 1}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-sans font-bold text-sm"
                    style={{
                      backgroundColor: "var(--fm-gold)",
                      color: "white",
                    }}
                  >
                    {r.initials}
                  </div>
                  <div>
                    <p
                      className="font-semibold text-sm"
                      style={{ color: "var(--fm-brown-primary)" }}
                    >
                      {r.name}
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: "var(--fm-brown-secondary)" }}
                    >
                      {r.location}
                    </p>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={13}
                      fill="#C6A15A"
                      style={{ color: "#C6A15A" }}
                    />
                  ))}
                </div>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--fm-brown-secondary)" }}
                >
                  "{r.text}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section
        className="py-16"
        style={{ backgroundColor: "var(--fm-espresso)" }}
        data-ocid="newsletter.section"
      >
        <div className="max-w-2xl mx-auto px-4 text-center">
          <p className="section-title mb-2" style={{ color: "var(--fm-gold)" }}>
            Stay Updated
          </p>
          <h2 className="font-serif text-3xl font-bold text-white mb-3">
            Subscribe & Get 10% Off
          </h2>
          <p
            className="text-sm mb-8"
            style={{ color: "rgba(250,247,241,0.75)" }}
          >
            Join 50,000+ happy customers and get exclusive deals, new arrivals
            alerts, and interior inspiration.
          </p>
          <form
            className="flex gap-3 justify-center flex-wrap"
            onSubmit={(e) => e.preventDefault()}
            data-ocid="newsletter.panel"
          >
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 min-w-52 px-5 py-3 rounded text-sm outline-none font-sans"
              style={{
                backgroundColor: "rgba(250,247,241,0.12)",
                border: "1px solid rgba(250,247,241,0.25)",
                color: "white",
              }}
              data-ocid="newsletter.input"
            />
            <button
              type="submit"
              className="px-7 py-3 rounded text-xs font-sans font-bold uppercase tracking-wider shrink-0"
              style={{ backgroundColor: "var(--fm-gold)", color: "white" }}
              data-ocid="newsletter.submit_button"
            >
              Subscribe Now
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
