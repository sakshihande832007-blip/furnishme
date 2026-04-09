import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    toast.success("Message sent! We'll get back to you within 24 hours.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: "var(--fm-background)" }}
    >
      <div
        className="py-12 text-center"
        style={{
          backgroundColor: "var(--fm-beige)",
          borderBottom: "1px solid var(--fm-border)",
        }}
      >
        <p className="section-title mb-2">We'd Love to Hear From You</p>
        <h1
          className="font-serif text-4xl font-bold"
          style={{ color: "var(--fm-brown-primary)" }}
        >
          Contact Us
        </h1>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-14">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="font-serif text-2xl font-bold mb-3"
              style={{ color: "var(--fm-brown-primary)" }}
            >
              Get in Touch
            </h2>
            <p
              className="text-sm leading-relaxed mb-10"
              style={{ color: "var(--fm-brown-secondary)" }}
            >
              Our furniture experts are here to help you create the home of your
              dreams. Whether you have questions about a product, need design
              advice, or want to track your order — we're just a message away.
            </p>
            <div className="space-y-6">
              {(
                [
                  {
                    icon: MapPin,
                    title: "Our Showroom",
                    sub: "123 Furniture Lane, Bandra West, Mumbai 400050",
                  },
                  {
                    icon: Phone,
                    title: "Call Us",
                    sub: "+91 98765 43210 (Mon–Sat, 10am–7pm)",
                  },
                  { icon: Mail, title: "Email", sub: "hello@furnishme.in" },
                  {
                    icon: Clock,
                    title: "Working Hours",
                    sub: "Monday – Saturday: 10:00 AM – 7:00 PM",
                  },
                ] as { icon: React.ElementType; title: string; sub: string }[]
              ).map(({ icon: Icon, title, sub }) => (
                <div key={title} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: "var(--fm-beige)",
                      border: "1px solid var(--fm-border)",
                    }}
                  >
                    <Icon size={17} style={{ color: "var(--fm-gold)" }} />
                  </div>
                  <div>
                    <p
                      className="font-semibold text-sm mb-0.5"
                      style={{ color: "var(--fm-brown-primary)" }}
                    >
                      {title}
                    </p>
                    <p
                      className="text-sm"
                      style={{ color: "var(--fm-brown-secondary)" }}
                    >
                      {sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl"
              style={{
                backgroundColor: "white",
                border: "1px solid var(--fm-border)",
              }}
              data-ocid="contact.panel"
            >
              <h3
                className="font-serif text-xl font-bold mb-6"
                style={{ color: "var(--fm-brown-primary)" }}
              >
                Send a Message
              </h3>
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                      style={{ color: "var(--fm-brown-primary)" }}
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Priya Sharma"
                      value={form.name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, name: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded text-sm outline-none font-sans"
                      style={{
                        backgroundColor: "var(--fm-beige)",
                        border: "1px solid var(--fm-border)",
                        color: "var(--fm-brown-primary)",
                      }}
                      data-ocid="contact.input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                      style={{ color: "var(--fm-brown-primary)" }}
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="priya@example.com"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      className="w-full px-4 py-3 rounded text-sm outline-none font-sans"
                      style={{
                        backgroundColor: "var(--fm-beige)",
                        border: "1px solid var(--fm-border)",
                        color: "var(--fm-brown-primary)",
                      }}
                      data-ocid="contact.input"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                    style={{ color: "var(--fm-brown-primary)" }}
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Product inquiry, Order tracking..."
                    value={form.subject}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, subject: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded text-sm outline-none font-sans"
                    style={{
                      backgroundColor: "var(--fm-beige)",
                      border: "1px solid var(--fm-border)",
                      color: "var(--fm-brown-primary)",
                    }}
                    data-ocid="contact.input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                    style={{ color: "var(--fm-brown-primary)" }}
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    placeholder="Tell us how we can help you..."
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded text-sm outline-none font-sans resize-none"
                    style={{
                      backgroundColor: "var(--fm-beige)",
                      border: "1px solid var(--fm-border)",
                      color: "var(--fm-brown-primary)",
                    }}
                    data-ocid="contact.textarea"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded flex items-center justify-center gap-2 text-sm btn-espresso disabled:opacity-60"
                  data-ocid="contact.submit_button"
                >
                  {submitting ? (
                    <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                  ) : (
                    <Send size={15} />
                  )}
                  {submitting ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
