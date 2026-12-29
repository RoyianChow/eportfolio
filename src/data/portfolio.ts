import projects from "./projects.json";
import experience from "./experience.json";
import reviewData from "./reviews.json";

export { projects, experience };

export const profile = {
  name: "Royian Chowdhury",
  shortName: "Royian Chowdhury",
  role: "Frontend Developer",
  location: "Toronto, ON",
  email: "royian.chowdhury27@gmail.com",
  github: "https://github.com/RoyianChow",
  website: "https://royianportfolio.vercel.app/",
  resume: "/royian-chowdhury-resume.docx",
  headline: "I engineer frontend experiences that feel clear, fast, and built for real use.",
  intro:
    "I build accessible forms, dashboards and learning platforms with Angular, React and Next.js. During an eight-month co-op with the Ontario Public Service, I built online forms for the Ministry of Children, Community and Social Services.",
  about:
    "I turn complex product requirements into clear, maintainable interfaces. My frontend work spans public-service forms, SaaS products, learning platforms, analytics dashboards, and e-commerce — always with close attention to usability, accessibility, responsive behavior, and the details that make a product feel finished.",
};

export const navItems = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Reviews", href: "#reviews" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const clientNames = [
  "Ontario MCCSS",
  "Checklick",
  "NBA Cap Tracker",
  "Natural Health Academy",
  "DesignBot",
  "Motivators.io",
  "Part Shops Canada",
];

export const capabilities = [
  {
    number: "01",
    title: "Component engineering",
    description:
      "Reusable React, Next.js, and Angular components with clear states, predictable behavior, and maintainable structure.",
    proof: "React · Next.js · Angular · TypeScript",
  },
  {
    number: "02",
    title: "Responsive product UI",
    description:
      "Interfaces designed to stay clear and usable across mobile, tablet, and desktop — including dense product workflows.",
    proof: "Layout systems · Mobile UX · Interaction design",
  },
  {
    number: "03",
    title: "Accessibility & forms",
    description:
      "Keyboard-aware interfaces, accessible form patterns, usable validation, and inclusive public-facing experiences.",
    proof: "WCAG-minded UI · Forms · Semantic HTML",
  },
  {
    number: "04",
    title: "Data-rich interfaces",
    description:
      "Dashboards, tables, filters, progress views, and visualizations that make complex information easier to act on.",
    proof: "Analytics · Tables · Recharts · State",
  },
  {
    number: "05",
    title: "Performance & discoverability",
    description:
      "Frontend improvements focused on perceived speed, sensible rendering, content structure, technical SEO, and polish.",
    proof: "Core UX · SEO · Next.js rendering",
  },
  {
    number: "06",
    title: "API & backend integration",
    description:
      "Frontend systems connected cleanly to authentication, REST APIs, server actions, payments, storage, and databases.",
    proof: "REST · Server Actions · Auth · Stripe",
  },
];

export const skillGroups = [
  {
    title: "Frontend core",
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "Responsive design"],
  },
  {
    title: "Frameworks & UI",
    items: ["React", "Next.js", "Angular", "Tailwind CSS", "Component systems"],
  },
  {
    title: "Product quality",
    items: ["Accessibility", "UI/UX", "Forms", "Performance", "SEO", "Data visualization"],
  },
  {
    title: "Integration fluency",
    items: ["REST APIs", "Node.js", "Next.js API routes", "Server Actions", "Authentication"],
  },
  {
    title: "Data & cloud",
    items: ["PostgreSQL", "NeonDB", "Prisma ORM", "DynamoDB", "AWS S3", "AWS Lambda"],
  },
  {
    title: "Workflow",
    items: ["Git", "GitHub", "Figma", "Vercel", "Microsoft Office", "Google Workspace"],
  },
];

export const education = {
  credential: "Advanced Diploma in Artificial Intelligence",
  school: "Centennial College",
  location: "Toronto, ON",
  date: "Jan 2021–Dec 2026",
  note: "Expected completion December 2026",
};

export const reviews = reviewData.map((review) => ({
  ...review,
  rating: 5 as const,
}));

const organizationCounts = reviews.reduce<Record<string, number>>((counts, review) => {
  counts[review.company] = (counts[review.company] ?? 0) + 1;
  return counts;
}, {});

export const reviewSummary = {
  total: reviews.length,
  organizations: Object.keys(organizationCounts).length,
  repeatClients: Object.values(organizationCounts).filter((count) => count > 1).length,
  averageRating:
    reviews.reduce((total, review) => total + review.rating, 0) / reviews.length,
};

export const proofStats = [
  { value: String(reviewSummary.total), label: "verified project reviews" },
  { value: String(reviewSummary.organizations), label: "reviewing organizations" },
  { value: String(reviewSummary.repeatClients), label: "repeat-client relationships" },
];
