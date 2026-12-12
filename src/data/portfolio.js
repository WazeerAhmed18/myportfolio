/**
 * Single source of truth for portfolio content.
 * Facts here come from /public/CV1.pdf, /public/CV.pdf and the previous site's config.
 * Edit this file to update the site — components only render what is here.
 */

export const profile = {
  name: "Wazeer Ahmed M",
  firstName: "Wazeer",
  lastName: "Ahmed M",
  title: "Software Engineer",
  rotatingTitles: [
    "Software Engineer",
    "Frontend Developer",
    "React JS Developer"
  ],
  intro:
    "I build fast, considered web products end to end — the interfaces people touch and the services that keep them honest.",
  summary:
    "From scheduling and billing in healthcare EHR systems to real-time AI voice agents on LiveKit, I work across React, Next.js and TypeScript on the front, and Node.js, REST APIs and databases on the back.",
  location: "Kodambakkam, Chennai, India",
  timezone: "Asia/Kolkata",
  resume: "/CV1.pdf",
  resumeFileName: "Wazeer_Ahmed_CV.pdf",
};

export const contact = {
  email: "wazeerahmedfl18@gmail.com",
  socials: [
    { id: "linkedin", label: "LinkedIn", handle: "in/wazeer-ahmed", href: "https://www.linkedin.com/in/wazeer-ahmed-681b08232" },
    { id: "github", label: "GitHub", handle: "@WazeerAhmed18", href: "https://github.com/WazeerAhmed18" },
    { id: "whatsapp", label: "WhatsApp", handle: "Message me", href: "https://wa.me/qr/JDRCXBNX7XSBK1" },
  ],
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

export const about = {
  lead:
    "I'm a developer who cares about the space between design and data — where a calendar has to respect a provider's availability, a voice agent has to feel instant, and a dashboard has to tell the truth at a glance.",
  paragraphs: [
    "I studied engineering at Rajalakshmi Engineering College (2019–2023), and since 2024 I've shipped production work across three teams: a precious-metals platform in Next.js at Weboin, clinical scheduling and billing at CapMinds, and AI-powered voice agent interfaces at Vknowlabs.",
    "Today I work across the stack — React, Next.js and TypeScript up front; Node.js, Express and REST APIs behind; Docker and Git to get it all into production. Lately I'm most interested in real-time systems: streaming audio, live state, and interfaces that stay calm while a lot happens underneath.",
  ],
  principles: [
    { title: "Interfaces are contracts", body: "Every screen makes promises about state. I design components so that loading, empty and error are first-class, not afterthoughts." },
    { title: "Close to the backend", body: "I like owning the API shape a UI depends on — validation, access rules and data flow — so the front end stays simple." },
    { title: "Ship, measure, refine", body: "Containerised, version-controlled, deployed early. Small reviewed increments beat big rewrites." },
  ],
  interests: ["Real-time & voice UIs", "Design systems", "Healthcare workflows", "Developer experience", "Motion design"],
  facts: [
    { value: "03", label: "Product teams" },
    { value: "2024", label: "Shipping since" },
    { value: "FE·BE·AI", label: "Across the stack" },
  ],
};

/** Dates shown exactly as they appear on the CV; Vknowlabs is the current role. */
export const experience = [
  {
    company: "Vknowlabs",
    role: "Software Engineer",
    period: "Current",
    location: "Chennai",
    summary:
      "Building the web layer for AI-powered voice agents — real-time conversation interfaces, operational dashboards, and the integrations that connect them to backend services.",
    highlights: [
      "Develop frontend and full-stack features in React, Next.js and TypeScript.",
      "Build interfaces for AI voice agents with real-time audio sessions via LiveKit.",
      "Develop product dashboards alongside the voice agent experience.",
      "Integrate REST APIs and collaborate closely with backend engineers on contracts.",
      "Ship with Docker and Git through to production deployments.",
    ],
    stack: ["react", "nextjs", "typescript", "livekit", "docker", "git"],
  },
  {
    company: "CapMinds",
    role: "Junior ReactJS Developer",
    period: "Nov 2024",
    location: "Chennai",
    summary:
      "Core features for the Billing and Scheduling modules of an Electronic Health Record (EHR) system, focused on clinical efficiency.",
    highlights: [
      "Dynamic calendar interfaces for appointment scheduling with provider availability and conflict resolution.",
      "Custom logic for insurance claims, invoice generation and payment tracking.",
      "Node.js services for billing events, claim submissions and schedule changes, with role-based validation.",
      "Modular, theme-compliant UI components with cross-browser consistency.",
    ],
    stack: ["react", "typescript", "nodejs", "mysql", "rest"],
  },
  {
    company: "Weboin Technologies",
    role: "Frontend Developer",
    period: "May — Nov 2024",
    location: "Chennai",
    summary:
      "Built MaxGold, a platform for buying and selling precious metals, from Figma designs to a production Next.js app.",
    highlights: [
      "Next.js with SSR and SSG for SEO, dynamic routing and reusable components.",
      "State management with Redux for smooth, predictable interactions.",
      "Responsive UI in Tailwind CSS, translated pixel-faithfully from Figma.",
      "Deployed to production on Vercel.",
    ],
    stack: ["nextjs", "react", "tailwind", "redux", "figma"],
  },
];

export const skillGroups = [
  { id: "frontend", label: "Frontend", skills: ["react", "nextjs", "javascript", "typescript", "html", "css", "tailwind"] },
  { id: "backend", label: "Backend", skills: ["nodejs", "express", "python", "rest"] },
  { id: "database", label: "Database", skills: ["mongodb", "firebase", "postgresql", "mysql"] },
  { id: "tools", label: "Tools", skills: ["git", "github", "docker", "vscode", "postman", "livekit", "figma"] },
];

/**
 * Public projects (live on GitHub Pages, linked from the previous site).
 * Repository URLs follow GitHub Pages' <user>.github.io/<repo> convention.
 */
export const projects = [
  {
    title: "Netflix Clone",
    kind: "Front-end recreation",
    description:
      "A recreation of Netflix's browse experience — top navigation, a full-bleed hero billboard with title art, and primary actions — built to study how a production streaming UI is composed.",
    image: "net",
    stack: ["html", "css", "javascript"],
    live: "https://wazeerahmed18.github.io/netflix-clone/",
    repo: "https://github.com/WazeerAhmed18/netflix-clone",
  },
  {
    title: "Nostra",
    kind: "E-commerce storefront",
    description:
      "A responsive fashion storefront landing page — product-led hero, clean typography and layouts that hold up from phone to desktop.",
    image: "nostra",
    stack: ["html", "css", "javascript"],
    live: "https://wazeerahmed18.github.io/Nostra/",
    repo: "https://github.com/WazeerAhmed18/Nostra",
  },
];

/** Professional work — private codebases, so no public links. */
export const clientWork = [
  {
    title: "AI Voice Agent Console",
    company: "AllSec",
    description: "Real-time interfaces and dashboards for AI-powered voice agents.",
    stack: ["nextjs", "typescript", "livekit"],
    visual: "voice",
  },
  {
    title: "Vozo EHR — Billing & Scheduling",
    company: "CapMinds",
    description: "Provider-aware calendars, claims, invoices and payment tracking.",
    stack: ["react", "typescript", "nodejs"],
    visual: "calendar",
  },
  {
    title: "MaxGold",
    company: "Weboin Technologies",
    description: "Precious-metals trading platform with SSR/SSG for search.",
    stack: ["nextjs", "redux", "tailwind"],
    visual: "market",
  },
];

/**
 * School records from /public/CV1.pdf, oldest first. The CV does not name the
 * board, so `board` is left null and hidden until it is filled in.
 */
export const schooling = [
  {
    level: "10th Grade",
    school: "Victoria Matric Higher Secondary School",
    board: null,
    start: "2016",
    end: "2017",
    percentage: 85,
  },
  {
    level: "12th Grade",
    school: "Victoria Matric Higher Secondary School",
    board: null,
    start: "2018",
    end: "2019",
    percentage: 65.83,
  },
];

export const education = {
  degree: "Bachelor of Engineering",
  school: "Rajalakshmi Engineering College",
  start: "2019",
  end: "2023",
  cgpa: 7.68,
  scale: 10,
};
