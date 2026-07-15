// All portfolio content lives here so components stay presentational.

export const EMAIL = "virajskn221@gmail.com";
export const PHONE = "+91 97937 67613";

export const NAV_LINKS = [
  { id: "skills", label: "Skills" },
  { id: "ai", label: "AI Workflow" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "lab", label: "Lab" },
  { id: "learning", label: "Learning" },
  { id: "contact", label: "Contact" },
];

export const HERO_ROLES = [
  "React.js  ·  JavaScript  ·  TypeScript",
  "Java REST APIs  ·  AWS EC2/S3",
  "Figma → pixel-perfect code",
  "Building fintech interfaces →",
];

export const HERO_STATS = [
  { to: 2, plus: true, caption: "COMPANIES SHIPPED FOR" },
  { to: 4, plus: true, caption: "LIVE PROJECTS" },
  { to: 3, plus: false, caption: "FINTECH PLATFORMS" },
];

export const MARQUEE_ITEMS = [
  "React.js", "TypeScript", "JavaScript ES6+", "Tailwind CSS", "Java",
  "REST APIs", "AWS", "Figma → Code", "Sass", "Git",
];

export const DONUT_SEGMENTS = [
  { val: 52, offset: 0, color: "#10E5A0", label: "Frontend 52%" },
  { val: 28, offset: 52, color: "#0BB584", label: "Cloud / Tools 28%" },
  { val: 20, offset: 80, color: "#F0B23C", label: "Backend 20%" },
];

export const SKILL_GROUPS = [
  {
    title: "Frontend",
    bars: [
      { label: "React.js & Hooks", pct: 92 },
      { label: "JavaScript (ES6+) / TypeScript", pct: 88 },
      { label: "HTML5 · CSS3 · Tailwind · Sass", pct: 90 },
    ],
  },
  {
    title: "Backend & Cloud",
    bars: [
      { label: "Java · REST APIs", pct: 70 },
      { label: "AWS (EC2, S3) · CI/CD · Netlify", pct: 65 },
      { label: "Git & GitHub workflow", pct: 85 },
    ],
  },
];

export const AI_CARDS = [
  { spark: "⚡", idx: "01", title: "Rapid prototyping", body: "Turn a Figma frame or a rough idea into a working, responsive UI in hours instead of days — then refine by hand." },
  { spark: "◈", idx: "02", title: "AI-assisted, human-refined", body: "AI drafts the boilerplate and scaffolding; I own the component architecture, edge-cases and pixel accuracy." },
  { spark: "↻", idx: "03", title: "Faster iteration", body: "Spin up design variations, refactors and fixes quickly — more directions explored, less time burned." },
  { spark: "✓", idx: "04", title: "Ship more, sweat less", body: "Same standards for clean, maintainable code — delivered faster, so I can focus on the details that matter." },
];

export const EXPERIENCE = [
  {
    date: ["● Feb 2026", "Present"],
    now: true,
    role: "IT Trainee",
    co: "Upmint Solutions Pvt. Ltd. · Delhi, India",
    points: [
      "Building React.js frontend across three fintech products — Account Aggregator, PFM & FIU — under senior guidance.",
      "Integrating Java REST APIs and learning backend-to-frontend data patterns.",
      "Supporting AWS deployment pipelines (EC2, S3) and production release workflows.",
      "Working in Agile sprints with Git-based PR & code review practice.",
    ],
    stack: ["React.js", "Java", "REST", "AWS", "Git"],
    amt: "CURRENT",
  },
  {
    date: ["Jul 2025", "Dec 2025"],
    now: false,
    role: "React Frontend Developer Intern",
    co: "MillenniumAi · Noida, India",
    points: [
      "Built a reusable React component library, improving UI consistency across web apps.",
      "Managed UI state with React Hooks; converted Figma into pixel-perfect responsive layouts.",
      "Improved performance via lazy loading, code splitting & conditional rendering.",
    ],
    stack: ["React.js", "Hooks", "Figma", "JS ES6+"],
    amt: "6 MO",
  },
  {
    date: ["Jan 2025", "Jun 2025"],
    now: false,
    role: "Frontend Development Intern",
    co: "Coding Nector · Gurugram, India",
    points: [
      "Built responsive UI components and integrated REST APIs for dynamic content.",
      "Implemented carousels, sliders & animations with Owl Carousel and CSS transitions.",
    ],
    stack: ["HTML5", "CSS3", "jQuery", "Bootstrap"],
    amt: "6 MO",
  },
];

export const PROJECTS = [
  {
    name: "Account Aggregator / PFM / FIU",
    tag: "ENTERPRISE",
    live: false,
    desc: "RBI-compliant fintech suite covering financial data sharing, personal-finance analytics & consent management across three modules. Contributing as part of structured training.",
    stack: ["React.js", "Java", "REST", "AWS"],
    linkText: "Internal · Upmint Solutions",
    href: null,
  },
  {
    name: "PowerFixit",
    tag: "LIVE",
    live: true,
    desc: "Custom tape-solutions business site — modular React with reusable components, dynamic rendering & automated Netlify CI/CD.",
    stack: ["React.js", "Hooks", "CSS3", "Netlify"],
    linkText: "powerfixit.netlify.app",
    href: "https://powerfixit.netlify.app",
  },
  {
    name: "Ratio",
    tag: "LIVE",
    live: true,
    desc: "Accounting & bookkeeping website with Flexbox layout, Owl Carousel sliders and smooth CSS animations.",
    stack: ["HTML5", "CSS3", "JavaScript", "jQuery"],
    linkText: "ratioskn221.netlify.app",
    href: "https://ratioskn221.netlify.app",
  },
  {
    name: "ResumeWale.com",
    tag: "LIVE",
    live: true,
    desc: "A career-services platform I build & run — crafting ATS-friendly resumes & CVs and optimizing profiles for job applications across every hiring platform.",
    stack: ["React.js", "ATS Resumes", "Profile Optimization", "Netlify"],
    linkText: "resumewale.com",
    href: "https://resumewale.com",
  },
];

export const ACCENTS = [
  { rgb: "16,229,160", hex: "#10E5A0", name: "Mint" },
  { rgb: "139,92,246", hex: "#8B5CF6", name: "Violet" },
  { rgb: "56,160,255", hex: "#38A0FF", name: "Blue" },
  { rgb: "240,178,60", hex: "#F0B23C", name: "Amber" },
  { rgb: "255,92,122", hex: "#FF5C7A", name: "Rose" },
];

export const LEARNING = [
  { name: "Java Spring Boot", state: "IN PROGRESS" },
  { name: "AWS — EC2, S3, IAM", state: "IN PROGRESS" },
  { name: "System Design", state: "QUEUED" },
  { name: "Docker", state: "QUEUED" },
];

export const EDUCATION = [
  { deg: "Master of Computer Applications (MCA)", uni: "Arunachal University of Studies, Gorakhpur", yr: "2022 — 2024" },
  { deg: "Bachelor of Arts (B.A.)", uni: "Siddharth University, Uttar Pradesh", yr: "2017 — 2020" },
];

export const CONTACT_LINKS = [
  { text: `✉ ${EMAIL}`, href: `mailto:${EMAIL}`, external: false },
  { text: `☎ ${PHONE}`, href: "tel:+919793767613", external: false },
  { text: "in · LinkedIn", href: "https://www.linkedin.com/in/viraj-srivastav-38a75b236", external: true },
  { text: "gh · GitHub", href: "https://github.com/virajskn221", external: true },
];

export const CMDK_ITEMS = [
  { label: "Skills", hint: "allocation", id: "skills" },
  { label: "AI Workflow", hint: "velocity", id: "ai" },
  { label: "Experience", hint: "transactions", id: "experience" },
  { label: "Projects", hint: "holdings", id: "projects" },
  { label: "Component Lab", hint: "interactive", id: "lab" },
  { label: "Currently Learning", hint: "roadmap", id: "learning" },
  { label: "Contact", hint: "reach out", id: "contact" },
  { label: "Top of page", hint: "home", id: "top" },
];
