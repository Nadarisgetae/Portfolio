// ─────────────────────────────────────────────────────────────────────────────
// lib/data.ts  –  ALL PERSONAL INFO IS HERE. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────────────────────

export const PERSONAL = {
  // ── Identity ───────────────────────────────────────────────────────────────
  name:        "Aditya Nadar",
  firstName:   "Aditya",
  tagline:     "CS Undergrad · Quant Finance · Crypto Analytics · Builder",
  location:    "India",
  degree:      "B.Tech Computer Science Engineering (2028)",
  university:  "BML Munjal University",

  // ── Contact ────────────────────────────────────────────────────────────────
  email:     "rishabnadar@gmail.com",       // ← UPDATE: your email
  phone:     "+91 9205964091",

  // ── Social Links ───────────────────────────────────────────────────────────
  github:    "Nadarisgetae",                // ← GitHub username (no @)
  linkedin:  "aditya-nadar",               // ← LinkedIn handle (after /in/)

  // ── Bio (shown in About section) ───────────────────────────────────────────
  bio: `I'm a Computer Science undergraduate at BML Munjal University with a
deep passion for quantitative finance, cryptocurrency analytics, and
computational finance. I combine rigorous mathematical thinking with
hands-on software engineering to build predictive financial systems and
data-driven applications.

Currently exploring quantum circuit–based models for cryptocurrency markets
and developing trading signal indicators. I believe the future of finance
lies at the intersection of mathematics, machine learning, and market
microstructure.`,

  // ── Profile image path (place image at /public/profile.jpg) ───────────────
  profileImage: "/profile.jpg",            // ← UPDATE: add your photo to /public/

  // ── CV / Resume (place PDF at /public/cv/resume.pdf) ─────────────────────
  cvPath: "/cv/resume.pdf",               // ← UPDATE: add your PDF to /public/cv/
};

// ─────────────────────────────────────────────────────────────────────────────
// Typing animation strings shown in the hero section
// ─────────────────────────────────────────────────────────────────────────────
export const TYPING_STRINGS = [
  "Quantitative Finance Engineer",
  "Crypto Market Analyst",
  "Financial ML Researcher",
  "Full-Stack Developer",
  "CS @ BML Munjal University",
];

// ─────────────────────────────────────────────────────────────────────────────
// Education entries
// ─────────────────────────────────────────────────────────────────────────────
export const EDUCATION = [
  {
    degree:      "B.Tech – Computer Science Engineering",
    institution: "BML Munjal University",
    year:        "2024 – 2028",
    score:       "CGPA: 6.08",
    icon:        "🎓",
  },
  {
    degree:      "Class XII – CBSE",
    institution: "Senior Secondary",
    year:        "2024",
    score:       "83%",
    icon:        "📚",
  },
  {
    degree:      "Class X – CBSE",
    institution: "Secondary School",
    year:        "2022",
    score:       "87%",
    icon:        "🏫",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Skills — grouped by category
// ─────────────────────────────────────────────────────────────────────────────
export const SKILLS = [
  {
    category: "Programming",
    icon: "💻",
    items: ["Python", "C", "SQL", "Java", "JavaScript", "HTML/CSS"],
  },
  {
    category: "Quant & Finance",
    icon: "📈",
    items: [
      "Time Series Analysis",
      "Volatility Modeling",
      "Portfolio Optimization",
      "Market Microstructure",
      "Risk Metrics",
      "Quantitative Research",
    ],
  },
  {
    category: "Data & Libraries",
    icon: "🔬",
    items: ["Pandas", "NumPy", "Matplotlib", "MySQL", "Data Pipelines"],
  },
  {
    category: "Tools & Platforms",
    icon: "🛠️",
    items: ["Git", "GitHub", "VS Code", "TradingView / Pine Script", "Google Colab"],
  },
  {
    category: "Web & Frameworks",
    icon: "🌐",
    items: ["React", "Next.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "Concepts",
    icon: "🧠",
    items: ["Data Structures & Algorithms", "OOP", "Blockchain", "Quantum Computing Basics"],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Experience entries
// ─────────────────────────────────────────────────────────────────────────────
export const EXPERIENCE = [
  {
    role:        "Chief Marketing Officer",
    company:     "PitchX",
    period:      "2024 – Present",
    description: [
      "Led strategic growth, digital outreach, and brand positioning initiatives.",
      "Structured partnership and sponsorship pipelines for institutional collaborations.",
      "Applied data-driven decision making for campaign optimization and engagement tracking.",
    ],
    icon: "🚀",
  },
  {
    role:        "Sponsorship Lead",
    company:     "University Events",
    period:      "2024 – Present",
    description: [
      "Structured and executed sponsorship acquisition strategies.",
      "Negotiated partnership agreements and managed financial allocations.",
      "Coordinated corporate engagement for large-scale institutional events.",
    ],
    icon: "🤝",
  },
  {
    role:        "Intern",
    company:     "ACIC – Atal Community Innovation Center",
    period:      "2024",
    description: [
      "Assisted in startup ecosystem analysis and innovation program coordination.",
      "Conducted research on early-stage venture models and incubation strategies.",
      "Supported operational processes and stakeholder engagement initiatives.",
    ],
    icon: "💡",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Research / Publications
// ─────────────────────────────────────────────────────────────────────────────
export const RESEARCH = [
  {
    title:       "Quantum Circuit–Based Financial Analysis for Cryptocurrency Markets",
    venue:       "STELMAR 2026 (Under Review)",
    description: "Proposed quantum circuit frameworks for modeling stochastic cryptocurrency price movements. Explored quantum-inspired optimization techniques for financial prediction systems and integrated computational finance concepts with advanced algorithmic modeling approaches.",
    tags:        ["Quantum Computing", "Cryptocurrency", "Financial Modeling"],
    icon:        "⚛️",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Certifications
// ─────────────────────────────────────────────────────────────────────────────
export const CERTIFICATIONS = [
  { name: "Quantitative Finance Fundamentals",                  issuer: "Learnex" },
  { name: "Financial Market Analysis & Cryptocurrency Analytics", issuer: "Learnex" },
  { name: "Data Structures and Algorithms",                     issuer: "University" },
  { name: "Probability and Statistics for Engineers",           issuer: "University" },
  { name: "Introduction to Blockchain Technology",             issuer: "Online" },
  { name: "Economic Analysis Job Simulation",                   issuer: "NSW Government · Forage" },
  { name: "Investment Banking Job Simulation",                  issuer: "JPMorgan Chase · Forage" },
  { name: "Introduction to Web Development",                   issuer: "Online" },
  { name: "Introduction to Databases (SQL)",                   issuer: "Online" },
  { name: "Git and Version Control Basics",                    issuer: "Online" },
];

// ─────────────────────────────────────────────────────────────────────────────
// Featured projects (manually curated, shown even without GitHub API)
// ─────────────────────────────────────────────────────────────────────────────
export const FEATURED_PROJECTS = [
  {
    name:        "BNB Quantitative Market Analysis",
    description: "End-to-end quantitative analysis on Binance Coin historical price data. Implemented rolling volatility models, moving averages, drawdown analysis, return distributions, and risk-adjusted performance metrics.",
    tags:        ["Python", "Pandas", "NumPy", "Matplotlib", "Quant Finance"],
    github:      "https://github.com/Nadarisgetae",
    demo:        "",
    category:    "Quant Finance",
    featured:    true,
    icon:        "📊",
  },
  {
    name:        "Crypto Volatility Lab",
    description: "Quantitative crypto risk analysis framework for volatility modeling and systemic shock detection. Implements candle-based market prediction with crash severity classification (Low / Medium / Extreme).",
    tags:        ["Python", "Volatility Modeling", "Risk Analysis", "Dashboard"],
    github:      "https://github.com/Nadarisgetae",
    demo:        "",
    category:    "Quant Finance",
    featured:    true,
    icon:        "⚡",
  },
  {
    name:        "Ease Buy – Confluence Trading Signal Indicator",
    description: "TradingView Pine Script indicator for high-probability BUY/SELL signal generation. Combines EMA trend alignment, RSI momentum filtering, volume spike confirmation, and pivot breakout logic with a live HUD dashboard.",
    tags:        ["Pine Script", "TradingView", "Technical Analysis", "Trading"],
    github:      "https://github.com/Nadarisgetae",
    demo:        "",
    category:    "Trading",
    featured:    true,
    icon:        "📉",
  },
  {
    name:        "TaskMaster – Collaborative Task Management",
    description: "Full-stack task management system with backend logic and database schemas for task lifecycle management. Features modular workflow tracking and optimized data handling.",
    tags:        ["Python", "SQL", "MySQL", "Backend", "Git"],
    github:      "https://github.com/Nadarisgetae",
    demo:        "",
    category:    "Software",
    featured:    false,
    icon:        "✅",
  },
];

// Project filter categories
export const PROJECT_CATEGORIES = ["All", "Quant Finance", "Trading", "Software"];
