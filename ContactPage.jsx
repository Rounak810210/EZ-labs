import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");

    // Basic validations
    if (!form.name || !form.email || !form.phone || !form.message) {
      setStatus("All fields are required.");
      return;
    }
    if (!validateEmail(form.email)) {
      setStatus("Invalid email format.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.status === 200) {
        setStatus("Form Submitted");
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("Something went wrong.");
      }
    } catch {
      setStatus("Network error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-6">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8">
        {/* Left: Hero / content */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="card rounded-3xl shadow-soft p-8 md:p-12 text-white"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
            Build. Ship. Scale.
          </h1>
          <p className="text-white/90 text-base md:text-lg leading-relaxed mb-6">
            We craft modern web products with performance, accessibility and delightful UX.
            Drop us a message — we’ll get back within 24 hours.
          </p>
          <ul className="space-y-2 text-white/90 text-sm md:text-base">
            <li>• Pixel-perfect implementation from Figma</li>
            <li>• API integrations that just work</li>
            <li>• Fully responsive from mobile to desktop</li>
          </ul>
        </motion.section>

        {/* Right: Contact form */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="card rounded-3xl shadow-soft p-8 md:p-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">Contact Us</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-white/70 outline-none focus:ring-4 focus:ring-blue-300"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                className="w-full p-4 rounded-xl bg-white/70 outline-none focus:ring-4 focus:ring-purple-300"
              />
            </div>
            <input
              type="text"
              name="phone"
              placeholder="Your Phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full p-4 rounded-xl bg-white/70 outline-none focus:ring-4 focus:ring-pink-300"
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              className="w-full p-4 h-32 rounded-xl bg-white/70 outline-none focus:ring-4 focus:ring-purple-300"
            />
            {status && (
              <p className="text-center text-white font-semibold">{status}</p>
            )}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              disabled={loading}
              className="w-full p-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold shadow-lg disabled:opacity-70"
            >
              {loading ? "Submitting..." : "Submit"}
            </motion.button>
          </form>
          <p className="mt-3 text-xs text-white/80 text-center">
            By submitting, you agree to our privacy policy.
          </p>
        </motion.section>
      </div>
    </div>
  );
}
