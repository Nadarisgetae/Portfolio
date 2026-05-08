// components/Projects.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Projects section: featured cards + live GitHub repos fetched via API
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiGithub, FiExternalLink, FiStar, FiGitBranch, FiCode } from "react-icons/fi";
import { PERSONAL, FEATURED_PROJECTS, PROJECT_CATEGORIES } from "../lib/data";

// GitHub repo shape returned by the API
interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
}

// Language → color mapping for the dot badge
const LANG_COLORS: Record<string, string> = {
  Python:     "#3572A5",
  JavaScript: "#F1E05A",
  TypeScript: "#2B7489",
  HTML:       "#E34C26",
  CSS:        "#563D7C",
  "C++":      "#F34B7D",
  C:          "#555555",
  Java:       "#B07219",
  default:    "#8B949E",
};

// ── Sub-component: featured project card ─────────────────────────────────────
function FeaturedCard({ project, index }: { project: typeof FEATURED_PROJECTS[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="project-card glass-card p-6 flex flex-col gap-4 group relative overflow-hidden"
    >
      {/* Gradient accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-accent via-gold to-transparent" />

      <div className="flex items-start justify-between gap-3">
        <span className="text-3xl">{project.icon}</span>
        <div className="flex gap-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg border border-accent/20 text-text-muted
                         hover:text-accent hover:border-accent/50 transition-all"
              aria-label="GitHub"
            >
              <FiGithub size={15} />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg border border-gold/20 text-text-muted
                         hover:text-gold hover:border-gold/50 transition-all"
              aria-label="Live Demo"
            >
              <FiExternalLink size={15} />
            </a>
          )}
        </div>
      </div>

      <div>
        <h3 className="font-display text-lg font-bold text-text-primary mb-2 group-hover:text-accent transition-colors">
          {project.name}
        </h3>
        <p className="font-body text-sm text-text-muted leading-relaxed">
          {project.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-mono px-2 py-0.5 rounded-md bg-accent/10
                       border border-accent/20 text-accent"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="pt-3 border-t border-accent/10">
        <span className="text-xs font-mono text-gold bg-gold/10 border border-gold/20
                         px-2 py-0.5 rounded-md">
          {project.category}
        </span>
      </div>
    </motion.div>
  );
}

// ── Sub-component: GitHub repo card ──────────────────────────────────────────
function RepoCard({ repo, index }: { repo: GitHubRepo; index: number }) {
  const langColor = LANG_COLORS[repo.language ?? ""] ?? LANG_COLORS.default;

  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="project-card glass-card p-5 flex flex-col gap-3 group
                 hover:border-accent/40 cursor-pointer block"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2 text-text-muted">
          <FiCode size={16} />
          <span className="text-xs font-mono uppercase tracking-wider">Repository</span>
        </div>
        <FiGithub size={16} className="text-text-muted group-hover:text-accent transition-colors" />
      </div>

      <h3 className="font-display text-base font-bold text-text-primary
                     group-hover:text-accent transition-colors capitalize">
        {repo.name.replace(/-/g, " ")}
      </h3>

      <p className="font-body text-xs text-text-muted leading-relaxed flex-1">
        {repo.description ?? "No description provided."}
      </p>

      {repo.topics.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {repo.topics.slice(0, 4).map((t) => (
            <span key={t} className="text-xs font-mono px-1.5 py-0.5 rounded bg-dark-600
                                      text-text-muted border border-white/5">
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-4 pt-2 border-t border-white/5">
        {repo.language && (
          <span className="flex items-center gap-1.5 text-xs font-mono text-text-muted">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: langColor }}
            />
            {repo.language}
          </span>
        )}
        <span className="flex items-center gap-1 text-xs font-mono text-text-muted">
          <FiStar size={12} /> {repo.stargazers_count}
        </span>
        <span className="flex items-center gap-1 text-xs font-mono text-text-muted">
          <FiGitBranch size={12} /> {repo.forks_count}
        </span>
      </div>
    </motion.a>
  );
}

// ── Main component ────────────────────────────────────────────────────────────
export default function Projects() {
  const [repos,      setRepos]      = useState<GitHubRepo[]>([]);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [showGitHub,   setShowGitHub]   = useState(false);

  // Fetch public repos from GitHub API
  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const res = await fetch(
          `https://api.github.com/users/${PERSONAL.github}/repos?sort=updated&per_page=20`
        );
        if (!res.ok) throw new Error("GitHub API error");
        const data: GitHubRepo[] = await res.json();
        // Filter out forked repos, sort by stars
        setRepos(
          data
            .filter((r: any) => !r.fork)
            .sort((a, b) => b.stargazers_count - a.stargazers_count)
        );
      } catch {
        setError("Could not load GitHub repositories.");
      } finally {
        setLoading(false);
      }
    };
    fetchRepos();
  }, []);

  // Filter featured projects by category
  const filteredFeatured =
    activeFilter === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-accent font-mono text-sm uppercase tracking-widest mb-3">
          02. Work
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-text-primary mb-4">
          Projects
        </h2>
        <p className="font-body text-text-muted max-w-xl mx-auto">
          A selection of my quantitative finance tools, data applications, and software projects.
        </p>
      </motion.div>

      {/* Category filter pills */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {PROJECT_CATEGORIES.map((cat) => (
          <motion.button
            key={cat}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveFilter(cat)}
            className={`px-5 py-2 rounded-full font-body text-sm font-medium transition-all duration-200 ${
              activeFilter === cat
                ? "bg-accent text-dark-900 shadow-lg shadow-accent/30"
                : "border border-accent/20 text-text-muted hover:border-accent/50 hover:text-accent"
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Featured projects grid */}
      <div className="mb-6">
        <h3 className="font-display text-xl font-bold text-text-primary mb-6 flex items-center gap-3">
          <span className="w-6 h-0.5 bg-accent" /> Featured Projects
        </h3>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredFeatured.map((project, i) => (
              <FeaturedCard key={project.name} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Toggle GitHub repos */}
      <div className="mt-16 text-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowGitHub(!showGitHub)}
          className="inline-flex items-center gap-2 px-6 py-3 border border-accent/30
                     text-accent font-body font-semibold rounded-xl hover:bg-accent/10
                     transition-all duration-200"
        >
          <FiGithub size={18} />
          {showGitHub ? "Hide GitHub Repos" : "Load All GitHub Repos"}
        </motion.button>
      </div>

      {/* GitHub repos grid */}
      <AnimatePresence>
        {showGitHub && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-10 overflow-hidden"
          >
            <h3 className="font-display text-xl font-bold text-text-primary mb-6 flex items-center gap-3">
              <span className="w-6 h-0.5 bg-accent" /> GitHub Repositories
            </h3>

            {loading && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="glass-card p-5 animate-pulse h-44 rounded-2xl" />
                ))}
              </div>
            )}

            {error && (
              <p className="text-center text-text-muted font-body py-8">{error}</p>
            )}

            {!loading && !error && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {repos.map((repo, i) => (
                  <RepoCard key={repo.id} repo={repo} index={i} />
                ))}
              </div>
            )}

            <div className="text-center mt-8">
              <a
                href={`https://github.com/${PERSONAL.github}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-accent font-body text-sm
                           hover:underline underline-offset-4"
              >
                View all on GitHub <FiExternalLink size={14} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
