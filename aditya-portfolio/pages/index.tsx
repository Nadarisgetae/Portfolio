// pages/index.tsx
// ─────────────────────────────────────────────────────────────────────────────
// Home page — assembles all sections in order
// ─────────────────────────────────────────────────────────────────────────────

import Head from "next/head";
import Navbar        from "../components/Navbar";
import Hero          from "../components/Hero";
import About         from "../components/About";
import Projects      from "../components/Projects";
import Resume        from "../components/Resume";
import Contact       from "../components/Contact";
import Footer        from "../components/Footer";
import ScrollProgress from "../components/ScrollProgress";
import { PERSONAL }  from "../lib/data";

export default function Home() {
  return (
    <>
      <Head>
        {/* ── SEO meta tags ─────────────────────────────────────────────── */}
        <title>{PERSONAL.name} · Portfolio</title>
        <meta
          name="description"
          content={`${PERSONAL.name} — ${PERSONAL.tagline}. Personal portfolio showcasing projects in quantitative finance, crypto analytics, and software development.`}
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="author" content={PERSONAL.name} />
        <meta name="keywords" content="Aditya Nadar, Quantitative Finance, Crypto, Portfolio, BML Munjal, Python, Next.js" />

        {/* ── Open Graph (for link previews) ───────────────────────────── */}
        <meta property="og:title"       content={`${PERSONAL.name} · Portfolio`} />
        <meta property="og:description" content={PERSONAL.tagline} />
        <meta property="og:type"        content="website" />
        <meta property="og:image"       content={PERSONAL.profileImage} />

        {/* ── Favicon ──────────────────────────────────────────────────── */}
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Scroll progress bar */}
      <ScrollProgress />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <Hero />

        {/* Subtle divider between sections */}
        <div className="h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent mx-8" />

        <About />

        <div className="h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent mx-8" />

        <Projects />

        <div className="h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent mx-8" />

        <Resume />

        <div className="h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent mx-8" />

        <Contact />
      </main>

      <Footer />
    </>
  );
}
