// components/Footer.tsx
import { FiGithub, FiLinkedin, FiMail, FiHeart } from "react-icons/fi";
import { PERSONAL } from "../lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-accent/10 mt-16 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center
                      justify-between gap-4">
        <p className="font-mono text-xs text-text-muted">
          © {year} {PERSONAL.name} · Built with Next.js + Tailwind
        </p>

        <div className="flex items-center gap-1 font-mono text-xs text-text-muted">
          Made with <FiHeart className="text-accent mx-1" size={12} /> in India
        </div>

        <div className="flex items-center gap-3">
          {[
            { icon: FiGithub,   href: `https://github.com/${PERSONAL.github}` },
            { icon: FiLinkedin, href: `https://linkedin.com/in/${PERSONAL.linkedin}` },
            { icon: FiMail,     href: `mailto:${PERSONAL.email}` },
          ].map(({ icon: Icon, href }, i) => (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 flex items-center justify-center rounded-lg border
                         border-white/10 text-text-muted hover:text-accent
                         hover:border-accent/40 transition-all duration-200"
            >
              <Icon size={14} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
