// components/Contact.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Contact section with form (mailto fallback) and social links
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMail, FiGithub, FiLinkedin, FiSend, FiMapPin, FiPhone,
} from "react-icons/fi";
import { PERSONAL } from "../lib/data";

const SOCIAL_LINKS = [
  {
    icon: FiGithub,
    label: "GitHub",
    value: `github.com/${PERSONAL.github}`,
    href: `https://github.com/${PERSONAL.github}`,
    color: "text-white",
  },
  {
    icon: FiLinkedin,
    label: "LinkedIn",
    value: `linkedin.com/in/${PERSONAL.linkedin}`,
    href: `https://linkedin.com/in/${PERSONAL.linkedin}`,
    color: "text-blue-400",
  },
  {
    icon: FiMail,
    label: "Email",
    value: PERSONAL.email,
    href: `mailto:${PERSONAL.email}`,
    color: "text-accent",
  },
  {
    icon: FiPhone,
    label: "Phone",
    value: PERSONAL.phone,
    href: `tel:${PERSONAL.phone}`,
    color: "text-gold",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Simple mailto fallback — replace with a real backend / EmailJS / Formspree as needed
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:${PERSONAL.email}?subject=${encodeURIComponent(
      form.subject || "Portfolio Contact"
    )}&body=${encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    )}`;
    window.open(mailtoLink);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-accent font-mono text-sm uppercase tracking-widest mb-3">
          04. Contact
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-text-primary mb-4">
          Get In Touch
        </h2>
        <p className="font-body text-text-muted max-w-lg mx-auto">
          Have a project, research collaboration, or opportunity in mind?
          I&apos;m always open to meaningful conversations.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left — info cards */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="glass-card p-8">
            <h3 className="font-display text-xl font-bold text-text-primary mb-6">
              Let&apos;s Connect
            </h3>
            <p className="font-body text-text-muted mb-8 leading-relaxed">
              Whether you&apos;re looking for a quant finance collaborator, a developer for your
              startup, or just want to talk markets and code — drop me a message.
            </p>

            <div className="space-y-4">
              {SOCIAL_LINKS.map(({ icon: Icon, label, value, href, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={label !== "Email" && label !== "Phone" ? "_blank" : undefined}
                  rel="noreferrer"
                  whileHover={{ x: 6 }}
                  className="flex items-center gap-4 p-4 rounded-xl border border-white/5
                             hover:border-accent/30 hover:bg-accent/5 transition-all duration-200 group"
                >
                  <div className={`w-10 h-10 flex items-center justify-center rounded-lg
                                   bg-dark-600 border border-white/10 ${color} group-hover:scale-110
                                   transition-transform duration-200`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-text-muted uppercase tracking-widest">
                      {label}
                    </p>
                    <p className="font-body text-sm text-text-primary">{value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Location card */}
          <div className="glass-card p-6 flex items-center gap-4">
            <div className="w-10 h-10 flex items-center justify-center rounded-lg
                            bg-accent/10 border border-accent/20 text-accent">
              <FiMapPin size={18} />
            </div>
            <div>
              <p className="text-xs font-mono text-text-muted uppercase tracking-widest">Location</p>
              <p className="font-body text-sm text-text-primary">
                {PERSONAL.location} · Open to Remote
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right — contact form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8"
        >
          <h3 className="font-display text-xl font-bold text-text-primary mb-6">
            Send a Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name + Email row */}
            <div className="grid sm:grid-cols-2 gap-5">
              {(["name", "email"] as const).map((field) => (
                <div key={field}>
                  <label className="block text-xs font-mono text-text-muted uppercase
                                    tracking-widest mb-2">
                    {field === "name" ? "Your Name" : "Your Email"}
                  </label>
                  <input
                    type={field === "email" ? "email" : "text"}
                    name={field}
                    value={form[field]}
                    onChange={handleChange}
                    required
                    placeholder={field === "name" ? "Aditya Nadar" : "hello@example.com"}
                    className="w-full px-4 py-3 rounded-xl bg-dark-600 border border-white/10
                               text-text-primary font-body text-sm placeholder:text-text-muted/50
                               focus:outline-none focus:border-accent/50 focus:ring-1
                               focus:ring-accent/30 transition-all duration-200"
                  />
                </div>
              ))}
            </div>

            {/* Subject */}
            <div>
              <label className="block text-xs font-mono text-text-muted uppercase
                                tracking-widest mb-2">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Collaboration / Opportunity / Just saying hi"
                className="w-full px-4 py-3 rounded-xl bg-dark-600 border border-white/10
                           text-text-primary font-body text-sm placeholder:text-text-muted/50
                           focus:outline-none focus:border-accent/50 focus:ring-1
                           focus:ring-accent/30 transition-all duration-200"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-xs font-mono text-text-muted uppercase
                                tracking-widest mb-2">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Tell me about your project or idea..."
                className="w-full px-4 py-3 rounded-xl bg-dark-600 border border-white/10
                           text-text-primary font-body text-sm placeholder:text-text-muted/50
                           focus:outline-none focus:border-accent/50 focus:ring-1
                           focus:ring-accent/30 transition-all duration-200 resize-none"
              />
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 bg-accent text-dark-900 font-body font-semibold rounded-xl
                         hover:bg-accent-light transition-all duration-200 flex items-center
                         justify-center gap-2 glow-btn shadow-lg shadow-accent/30"
            >
              {sent ? (
                "✅ Message Sent!"
              ) : (
                <>
                  <FiSend size={16} /> Send Message
                </>
              )}
            </motion.button>

            <p className="text-xs font-mono text-center text-text-muted opacity-60">
              Opens your mail client · Alternatively email directly at{" "}
              <a href={`mailto:${PERSONAL.email}`} className="text-accent underline underline-offset-2">
                {PERSONAL.email}
              </a>
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
