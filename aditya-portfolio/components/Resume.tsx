// components/Resume.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Resume section – embedded PDF viewer + download button
// Uses an <iframe> for universal compatibility (react-pdf needs canvas)
// ─────────────────────────────────────────────────────────────────────────────

import { motion } from "framer-motion";
import { FiDownload, FiExternalLink } from "react-icons/fi";
import { PERSONAL } from "../lib/data";

export default function Resume() {
  return (
    <section id="resume" className="py-24 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <p className="text-accent font-mono text-sm uppercase tracking-widest mb-3">
          03. Resume
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-text-primary mb-4">
          My CV
        </h2>
        <p className="font-body text-text-muted max-w-lg mx-auto">
          Download or view my resume below. Keep scrolling for the full picture.
        </p>
      </motion.div>

      {/* Action buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="flex flex-wrap justify-center gap-4 mb-10"
      >
        <motion.a
          href={PERSONAL.cvPath}
          download
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-dark-900
                     font-body font-semibold rounded-xl hover:bg-accent-light
                     transition-all duration-200 shadow-lg shadow-accent/30 glow-btn"
        >
          <FiDownload size={18} /> Download CV
        </motion.a>

        <motion.a
          href={PERSONAL.cvPath}
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 px-6 py-3 border border-accent/40
                     text-accent font-body font-semibold rounded-xl hover:bg-accent/10
                     transition-all duration-200"
        >
          <FiExternalLink size={18} /> Open in New Tab
        </motion.a>
      </motion.div>

      {/* PDF embed */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="glass-card overflow-hidden"
        style={{ height: "85vh", minHeight: 600 }}
      >
        {/* iframe works everywhere without extra dependencies */}
        <iframe
          src={`${PERSONAL.cvPath}#toolbar=0&navpanes=0&scrollbar=0`}
          title="Aditya Nadar Resume"
          className="w-full h-full border-0"
          style={{ background: "#1a1a2e" }}
        />
      </motion.div>

      {/* Note for placeholder state */}
      <p className="text-center text-xs font-mono text-text-muted mt-4 opacity-60">
        📌 Place your CV PDF at <code className="text-accent">/public/cv/resume.pdf</code> to populate the viewer.
      </p>
    </section>
  );
}
