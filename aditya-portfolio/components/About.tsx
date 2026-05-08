// components/About.tsx
// ─────────────────────────────────────────────────────────────────────────────
// About section: bio, skills grid, education timeline, experience, research
// ─────────────────────────────────────────────────────────────────────────────

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  PERSONAL, SKILLS, EDUCATION, EXPERIENCE, RESEARCH, CERTIFICATIONS,
} from "../lib/data";

// Reusable fade-in-up variant
const fadeUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay, ease: "easeOut" },
  }),
};

// ── Sub-component: animated section title ─────────────────────────────────────
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-display text-2xl font-bold mb-6 section-heading text-text-primary">
      {children}
    </h3>
  );
}

// ── Sub-component: skill category card ───────────────────────────────────────
function SkillCard({ category, icon, items, delay }: {
  category: string; icon: string; items: string[]; delay: number;
}) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      custom={delay}
      className="glass-card p-5 hover:border-accent/40 transition-all duration-300"
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl">{icon}</span>
        <h4 className="font-display text-sm font-semibold text-accent uppercase tracking-widest">
          {category}
        </h4>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="text-xs font-mono px-2 py-1 rounded-md bg-accent/10
                       border border-accent/20 text-text-muted"
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

// ── Sub-component: timeline entry ─────────────────────────────────────────────
function TimelineEntry({ icon, title, subtitle, meta, bullets, delay }: {
  icon: string; title: string; subtitle: string; meta: string;
  bullets?: string[]; delay: number;
}) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      custom={delay}
      className="relative pl-12 pb-8 border-l border-accent/20 last:border-0"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-0 -translate-x-1/2 w-8 h-8 rounded-full
                      bg-dark-700 border-2 border-accent flex items-center justify-center text-sm">
        {icon}
      </div>

      <div className="glass-card p-4 hover:border-accent/40 transition-all duration-300">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
          <div>
            <h4 className="font-display font-bold text-text-primary">{title}</h4>
            <p className="text-accent text-sm font-body">{subtitle}</p>
          </div>
          <span className="text-xs font-mono text-text-muted bg-dark-600 px-2 py-1 rounded-md">
            {meta}
          </span>
        </div>
        {bullets && (
          <ul className="mt-3 space-y-1">
            {bullets.map((b, i) => (
              <li key={i} className="text-sm font-body text-text-muted flex gap-2">
                <span className="text-accent mt-1">›</span> {b}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}

// ── Main component ─────────────────────────────────────────────────────────────
export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="about" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section heading */}
      <motion.div
        ref={ref}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="text-center mb-16"
      >
        <p className="text-accent font-mono text-sm uppercase tracking-widest mb-3">
          01. About
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-text-primary">
          Who I Am
        </h2>
      </motion.div>

      {/* Bio */}
      <div className="grid lg:grid-cols-3 gap-8 mb-20">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={0.1}
          className="lg:col-span-2 glass-card p-8"
        >
          <SectionTitle>Professional Summary</SectionTitle>
          {PERSONAL.bio.trim().split("\n\n").map((para, i) => (
            <p key={i} className="font-body text-text-muted leading-relaxed mb-4 last:mb-0">
              {para.trim()}
            </p>
          ))}
        </motion.div>

        {/* Quick stats */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          custom={0.2}
          className="glass-card p-8 flex flex-col gap-6"
        >
          <SectionTitle>Quick Facts</SectionTitle>
          {[
            { label: "University", value: "BML Munjal" },
            { label: "Year",       value: "2024–2028" },
            { label: "Branch",     value: "CSE" },
            { label: "CGPA",       value: "6.08" },
            { label: "Focus",      value: "Quant Finance" },
            { label: "Location",   value: PERSONAL.location },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between border-b border-accent/10 pb-2">
              <span className="text-text-muted text-sm font-body">{label}</span>
              <span className="text-accent text-sm font-mono font-semibold">{value}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Skills grid */}
      <div className="mb-20">
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl font-bold text-text-primary">
            Technical Skills
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILLS.map((skill, i) => (
            <SkillCard key={skill.category} {...skill} delay={i * 0.08} />
          ))}
        </div>
      </div>

      {/* Education & Experience side by side */}
      <div className="grid lg:grid-cols-2 gap-12 mb-20">
        {/* Education */}
        <div>
          <div className="mb-8">
            <p className="text-accent font-mono text-sm uppercase tracking-widest mb-2">
              Academic
            </p>
            <h2 className="font-display text-3xl font-bold text-text-primary">Education</h2>
          </div>
          <div className="space-y-0">
            {EDUCATION.map((edu, i) => (
              <TimelineEntry
                key={edu.degree}
                icon={edu.icon}
                title={edu.degree}
                subtitle={edu.institution}
                meta={`${edu.year} · ${edu.score}`}
                delay={i * 0.1}
              />
            ))}
          </div>
        </div>

        {/* Experience */}
        <div>
          <div className="mb-8">
            <p className="text-accent font-mono text-sm uppercase tracking-widest mb-2">
              Professional
            </p>
            <h2 className="font-display text-3xl font-bold text-text-primary">Experience</h2>
          </div>
          <div className="space-y-0">
            {EXPERIENCE.map((exp, i) => (
              <TimelineEntry
                key={exp.role}
                icon={exp.icon}
                title={exp.role}
                subtitle={exp.company}
                meta={exp.period}
                bullets={exp.description}
                delay={i * 0.1}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Research */}
      <div className="mb-20">
        <div className="text-center mb-10">
          <p className="text-accent font-mono text-sm uppercase tracking-widest mb-2">
            Academic Work
          </p>
          <h2 className="font-display text-3xl font-bold text-text-primary">Research</h2>
        </div>
        {RESEARCH.map((r, i) => (
          <motion.div
            key={r.title}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={i * 0.1}
            className="glass-card p-6 border-l-4 border-accent mb-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
              <div className="flex items-start gap-3">
                <span className="text-2xl">{r.icon}</span>
                <div>
                  <h4 className="font-display font-bold text-text-primary">{r.title}</h4>
                  <p className="text-gold text-sm font-mono mt-1">{r.venue}</p>
                </div>
              </div>
            </div>
            <p className="font-body text-text-muted text-sm leading-relaxed mb-4">
              {r.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {r.tags.map((tag) => (
                <span key={tag} className="text-xs font-mono px-2 py-1 rounded-md
                                           bg-gold/10 border border-gold/30 text-gold">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Certifications */}
      <div>
        <div className="text-center mb-10">
          <h2 className="font-display text-3xl font-bold text-text-primary">
            Certifications
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CERTIFICATIONS.map((cert, i) => (
            <motion.div
              key={cert.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i * 0.05}
              className="glass-card p-4 flex items-start gap-3
                         hover:border-accent/40 transition-all duration-300"
            >
              <span className="text-accent mt-1 text-lg">🏅</span>
              <div>
                <p className="font-body text-sm font-semibold text-text-primary">{cert.name}</p>
                <p className="text-xs font-mono text-text-muted mt-1">{cert.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
