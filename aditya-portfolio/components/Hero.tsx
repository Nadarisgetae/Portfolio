// components/Hero.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Full-screen hero with animated typing effect, floating blobs, and CTA buttons
// ─────────────────────────────────────────────────────────────────────────────

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from "react-icons/fi";
import { PERSONAL, TYPING_STRINGS } from "../lib/data";

// Build the sequence array that react-type-animation expects:
// [string, pause, string, pause, ...]
const TYPING_SEQUENCE = TYPING_STRINGS.flatMap((str) => [str, 2000]);

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden noise-bg"
    >
      {/* ── Background gradient blobs ─────────────────────────────────────── */}
      <div
        className="hero-blob w-96 h-96 bg-accent"
        style={{ top: "10%", left: "5%", animationDelay: "0s" }}
      />
      <div
        className="hero-blob w-72 h-72 bg-gold"
        style={{ bottom: "15%", right: "8%", animationDelay: "3s" }}
      />
      <div
        className="hero-blob w-56 h-56 bg-accent-dark"
        style={{ top: "50%", right: "20%", animationDelay: "6s" }}
      />

      {/* ── Grid overlay for depth ────────────────────────────────────────── */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,212,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.3) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* ── Main content ─────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">

        {/* Badge pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full
                     border border-accent/30 bg-accent/10 text-accent text-sm font-body"
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          Available for Opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl sm:text-7xl lg:text-8xl font-extrabold mb-4"
        >
          {PERSONAL.firstName}{" "}
          <span className="gradient-text">Nadar</span>
        </motion.h1>

        {/* Typing animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="h-12 mb-6 flex items-center justify-center"
        >
          <span className="font-mono text-xl sm:text-2xl text-accent">
            <TypeAnimation
              sequence={TYPING_SEQUENCE}
              wrapper="span"
              speed={50}
              deletionSpeed={70}
              repeat={Infinity}
            />
          </span>
        </motion.div>

        {/* Short bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="max-w-2xl mx-auto text-text-muted font-body text-lg mb-10 leading-relaxed"
        >
          {PERSONAL.tagline} — building data-driven financial systems and
          open-source tools at the intersection of mathematics, code, and markets.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          {/* View Projects */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollTo("#projects")}
            className="px-7 py-3 bg-accent text-dark-900 font-body font-semibold rounded-xl
                       hover:bg-accent-light transition-all duration-200 glow-btn shadow-lg
                       shadow-accent/30"
          >
            View Projects
          </motion.button>

          {/* Download CV */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={PERSONAL.cvPath}
            download
            className="px-7 py-3 border border-accent/50 text-accent font-body font-semibold
                       rounded-xl hover:bg-accent/10 transition-all duration-200"
          >
            Download CV
          </motion.a>

          {/* Contact Me */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollTo("#contact")}
            className="px-7 py-3 border border-white/10 text-text-primary font-body
                       font-semibold rounded-xl hover:bg-white/5 transition-all duration-200"
          >
            Contact Me
          </motion.button>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex items-center justify-center gap-5 mb-16"
        >
          {[
            { icon: FiGithub,   href: `https://github.com/${PERSONAL.github}`,            label: "GitHub" },
            { icon: FiLinkedin, href: `https://linkedin.com/in/${PERSONAL.linkedin}`,     label: "LinkedIn" },
            { icon: FiMail,     href: `mailto:${PERSONAL.email}`,                         label: "Email" },
          ].map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target={label !== "Email" ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={label}
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 flex items-center justify-center rounded-xl border
                         border-accent/20 text-text-muted hover:text-accent
                         hover:border-accent/50 hover:bg-accent/10 transition-all duration-200"
            >
              <Icon size={18} />
            </motion.a>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          onClick={() => scrollTo("#about")}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-text-muted hover:text-accent transition-colors"
          aria-label="Scroll down"
        >
          <FiArrowDown size={24} />
        </motion.button>
      </div>
    </section>
  );
}
