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

export const projects = [
  {
    id: "mccss",
    index: "01",
    title: "MCCSS Online Forms",
    type: "Ontario Public Service",
    role: "Front-End Developer · Co-op",
    frontendScope: "Angular forms · Accessibility · Service integration",
    date: "Sep 2023–Apr 2024",
    summary:
      "I spent eight months at Ontario’s Ministry of Children, Community and Social Services (MCCSS) working on how people enter information online and how that information reaches ministry systems.",
    contributions: [
      "Improved the accessibility and usability of public-facing forms.",
      "Built interactive forms in Angular to guide people through data entry.",
      "Connected the forms to Spring Boot services so the application could process the information people entered.",
    ],
    outcome: "People could enter information through a clearer, more accessible interface connected to the ministry’s existing services.",
    stack: ["Angular", "TypeScript", "Accessible forms", "Spring Boot"],
    liveUrl: "https://www.froonline.mcss.gov.on.ca/",
    codeUrl: "",
    visual: "forms",
    reviewProject: "",
  },
  {
    id: "checklick",
    index: "02",
    title: "Checklick V5",
    type: "SaaS product redesign",
    role: "Frontend Developer",
    frontendScope: "React components · Product workflows · UI consistency",
    date: "Mar–May 2025",
    summary:
      "Frontend contribution to a React-based product redesign, focused on scalable components and a more consistent product experience.",
    contributions: [
      "Supported the redesign and rebuild using modern component-based React development.",
      "Reviewed product workflows, interface structure, and frontend requirements.",
      "Built and refined components around usability, consistency, and clean interaction patterns.",
    ],
    outcome: "A more consistent React interface foundation for Checklick V5 product workflows.",
    stack: ["React", "JavaScript", "Component UI", "SaaS UX"],
    liveUrl: "https://www.checklick.com/",
    codeUrl: "",
    visual: "product",
    reviewProject: "Front End Coding in React.js",
  },
  {
    id: "nba-cap-tracker",
    index: "03",
    title: "NBA Cap Tracker",
    type: "Sports analytics platform",
    role: "Full-Stack Developer",
    frontendScope: "Next.js UI · Responsive tables · Authentication",
    date: "Apr–May 2024 · May–Jul 2026",
    summary:
      "A data-heavy salary cap product that turns multi-year contracts, team payroll, cap holds, options, and tax information into navigable views.",
    contributions: [
      "Modernized the interface in Next.js and added a complete user login experience.",
      "Refined salary tables and financial views for clearer scanning and comparison.",
      "Supported data-quality workflows so complex contract information is presented consistently.",
    ],
    outcome: "A clearer way to scan, compare, and navigate complex salary-cap information.",
    stack: ["Next.js", "TypeScript", "Responsive UI", "Data tables", "Authentication"],
    liveUrl: "https://nba-cap-tracker.vercel.app/",
    codeUrl: "",
    visual: "dashboard",
    reviewProject: "NBA Cap Tracker Website Enhancement",
  },
  {
    id: "health-academy",
    index: "04",
    title: "Natural Health Academy",
    type: "Learning management system",
    role: "Full-Stack Developer",
    frontendScope: "Learning journeys · Dashboards · Responsive course UI",
    date: "Sep–Nov 2024 · Jan–Apr 2026",
    summary:
      "A production learning experience for nutrition education, with connected course, lesson, quiz, enrollment, and progress workflows.",
    contributions: [
      "Improved information architecture, responsive UX, performance, SEO, and course delivery.",
      "Built student dashboards, lesson and quiz interfaces, progress tracking, and admin workflows.",
      "Connected the experience to authentication, storage, course management, and payment flows.",
    ],
    outcome: "A connected learning journey spanning enrollment, coursework, progress, and administration.",
    stack: ["Next.js", "React", "LMS UX", "Dashboards", "Stripe", "Prisma"],
    liveUrl: "https://healthacademy.ca/",
    codeUrl: "https://github.com/RoyianChow/HealthAcademyLMS",
    visual: "learning",
    reviewProject: "Online Learning Platform Development",
  },
  {
    id: "designbot",
    index: "05",
    title: "DesignBot Interface Tools",
    type: "AI-supported design workflow",
    role: "Web & Data Project Contributor",
    frontendScope: "Image tools · SVG workflows · Interaction design",
    date: "Jan–May 2023 · Dec 2023–Apr 2024",
    summary:
      "Interface tooling for an AI-supported industrial design platform, including visual selection and manipulation workflows.",
    contributions: [
      "Improved the usability of image selection, image manipulation, and design workflows.",
      "Supported SVG-to-parameter workflows used in AI and machine learning use cases.",
      "Translated technical processing requirements into clearer user-facing interactions.",
    ],
    outcome: "More usable image-selection and manipulation tools for an experimental AI-assisted workflow.",
    stack: ["Frontend UI", "SVG", "Image workflows", "AI product"],
    liveUrl: "",
    codeUrl: "",
    visual: "canvas",
    reviewProject: "Website Development: Image Selection and Manipulation",
  },
  {
    id: "part-shops",
    index: "06",
    title: "Part Shops Canada",
    type: "E-commerce experience",
    role: "Website Developer",
    frontendScope: "Storefront UX · Responsive commerce · Reusable templates",
    date: "Jul–Aug 2024",
    summary:
      "A powersports parts storefront improved for clearer product discovery, smoother commerce flows, and reusable rollout across related websites.",
    contributions: [
      "Updated the WordPress and WooCommerce experience with stronger UI/UX and e-commerce usability.",
      "Improved frontend performance and the clarity of key shopping journeys.",
      "Helped establish a reusable template structure for additional related sites.",
    ],
    outcome: "A more usable storefront and a reusable foundation for related commerce websites.",
    stack: ["WordPress", "WooCommerce", "Responsive UI", "Performance"],
    liveUrl: "https://www.thepartshops.com/",
    codeUrl: "",
    visual: "commerce",
    reviewProject: "Website Development Project",
  },
];

export const experience = [
  {
    role: "Full-Stack Developer",
    company: "NBA Cap Tracker",
    date: "Apr–May 2024 · May–Jul 2026",
    focus: "Next.js product UI, authentication, analytics, and complex salary data presentation.",
  },
  {
    role: "Full-Stack Developer",
    company: "HAPPY NUTRITION / Natural Health Academy",
    date: "Sep–Nov 2024 · Jan–Apr 2026",
    focus: "LMS experience, responsive course delivery, student dashboards, performance, and SEO.",
  },
  {
    role: "Frontend Developer",
    company: "Checklick",
    date: "Mar–May 2025",
    focus: "React component development for the Checklick V5 product redesign.",
  },
  {
    role: "Website Developer",
    company: "Part Shops Canada Ltd.",
    date: "Jul–Aug 2024",
    focus: "WordPress and WooCommerce UI/UX, performance, and reusable site templates.",
  },
  {
    role: "Front-End Developer · Co-op",
    company: "Ministry of Children, Community and Social Services",
    date: "Sep 2023–Apr 2024",
    focus: "Eight-month co-op building accessible Angular forms and connecting them to Spring Boot services.",
  },
  {
    role: "Web & Data Project Contributor",
    company: "DesignBot",
    date: "Jan–May 2023 · Dec 2023–Apr 2024",
    focus: "Image selection, SVG manipulation, and AI-supported design workflow usability.",
  },
  {
    role: "Webshop & Data Contributor",
    company: "Motivators.io",
    date: "Oct 2023–Mar 2024",
    focus: "Webshop integration, assessment data views, and visualization workflows.",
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

const reviewData = [
  {
    company: "HAPPY NUTRITION / Natural Health Academy",
    reviewer: "Olga Grass",
    reviewerRole: "CNP",
    date: "May 14, 2026",
    project: "AI-Powered Educational Content Development and AI Agent Improvement",
    quote:
      "As usual, Royian is great to work with. Knowledgeable, creative and a great team leader.",
    url: "https://levelup.riipen.com/feedback_recipients/DOpRrXPL",
  },
  {
    company: "HAPPY NUTRITION / Natural Health Academy",
    reviewer: "Olga Grass",
    reviewerRole: "CNP",
    date: "March 17, 2026",
    project: "Health Academy Website Enhancement",
    quote: "Royian is very organized, knowledgeable, and a great team leader!",
    url: "https://levelup.riipen.com/feedback_recipients/3LWWwRRL",
  },
  {
    company: "Checklick",
    reviewer: "Josh Northcott",
    reviewerRole: "CTO",
    date: "May 7, 2025",
    project: "Front End Coding in React.js",
    quote:
      "Royian was a pleasure to work with, professional and dedicated, and I would happily work with him in the future if the possibility arises.",
    url: "https://levelup.riipen.com/feedback_recipients/XzK7MKEz",
  },
  {
    company: "HAPPY NUTRITION / Natural Health Academy",
    reviewer: "Olga Grass",
    reviewerRole: "CNP",
    date: "November 8, 2024",
    project: "Online Learning Platform Development",
    quote:
      "Royian did a great work on developing an online learning platform. He was easy to talk to, took the time to understand the requirements, followed the instructions, and provided valuable feedback on how to improve the project.",
    url: "https://levelup.riipen.com/feedback_recipients/rV0moeOl",
  },
  {
    company: "MyKCloud Consulting Inc.",
    reviewer: "Kapil Vyas",
    reviewerRole: "Cloud Consultant and Enterprise Architect",
    date: "September 8, 2024",
    project: "Cloud Consulting Market Research Project",
    quote:
      "Royian’s work was very helpful for the company success. He had delivered excellent work in time.",
    url: "https://levelup.riipen.com/feedback_recipients/wzPnmAVy",
  },
  {
    company: "Part Shops Canada Ltd.",
    reviewer: "Richard Gastmeier",
    reviewerRole: "President",
    date: "August 27, 2024",
    project: "Website Development Project",
    quote:
      "Royian did a very complicated project for us with many changes and adjustments required during the course of it. He handled it professionally and produced an excellent result for us. Highly recommended.",
    url: "https://levelup.riipen.com/feedback_recipients/XzKoRbzG",
  },
  {
    company: "NBA Cap Tracker",
    reviewer: "Ryan Brooks",
    reviewerRole: "President",
    date: "May 18, 2024",
    project: "NBA Cap Tracker Website Enhancement",
    quote:
      "Royian is a very knowledgeable and thoughtful person. He came up with several updates and strategies on his own and implemented many going above and beyond the scope of this project. I highly recommend Royian for your team.",
    url: "https://levelup.riipen.com/feedback_recipients/qzqmm2zl",
  },
  {
    company: "DesignBot",
    reviewer: "Yann-Seing Law-Kam Cio",
    reviewerRole: "CEO",
    date: "May 6, 2024",
    project: "Website Development: Image Selection and Manipulation",
    quote:
      "Great to work with Royian as usual. This is the third time we work together and Royian still has the same involvement and dedication to the project. This combined with good coding and communication skills helps us progress in our front end development!",
    url: "https://levelup.riipen.com/feedback_recipients/3LWJ2nzB",
  },
  {
    company: "Motivators.io",
    reviewer: "Chris Mulhall",
    reviewerRole: "Founder and CEO",
    date: "April 2, 2024",
    project: "Data Analysis and Visualization",
    quote:
      "This is our 2nd project in partnership with Royian. He’s been an excellent partner and developer. Royian also took on a technical leader role where he organized the work and technical project plan for other students. He demonstrated an eagerness to learn new skills related to AI, chatbots, dashboards, access and permissions, and front and back-end integration. I’d highly recommend Royian to others.",
    url: "https://levelup.riipen.com/feedback_recipients/pORpPBLq",
  },
  {
    company: "Motivators.io",
    reviewer: "Chris Mulhall",
    reviewerRole: "Founder and CEO",
    date: "December 24, 2023",
    project: "Webshop Creation and Integration",
    quote:
      "Royian is an outstanding partner; demonstrated in his technical and business acumen. He was willing to challenge the status quo to ensure that the software development and UI/UX were of the highest quality. He was very responsive and collaborative throughout the project. I’d highly recommend him to other Riipen employers.",
    url: "https://levelup.riipen.com/feedback_recipients/kVaDDWL5",
  },
  {
    company: "DesignBot",
    reviewer: "Yann-Seing Law-Kam Cio",
    reviewerRole: "CEO",
    date: "May 14, 2023",
    project: "Parameterized Image Format — Part 2",
    quote:
      "I had the pleasure to work again with Mr. Chowdhury. He showed great skill of leadership in the continuation of our project, and what stands out the most is the resourcefulness and implication on the project.",
    url: "https://levelup.riipen.com/feedback_recipients/vO105ZVE",
  },
  {
    company: "DifferentMatters",
    reviewer: "Lora Crestan",
    reviewerRole: "Special Project Lead",
    date: "April 30, 2023",
    project: "Software Development Grant Writing Canada",
    quote:
      "Working with Royian was a treat. He took full responsibility for leading the project, provided creative suggestions and exceeded all expectations in his delivery.",
    url: "https://levelup.riipen.com/feedback_recipients/AVMr69OE",
  },
  {
    company: "DesignBot",
    reviewer: "Yann-Seing Law-Kam Cio",
    reviewerRole: "CEO",
    date: "March 19, 2023",
    project: "Parameterized Image Format",
    quote:
      "Right from the start, Mr. Chowdhury showed great motivation and professionalism. Mr. Chowdhury came to our weekly meetings prepared and informed about the project and its progression. He has excellent communication skills and involvement in the project, which he demonstrated by presenting his work and suggesting solutions to the problem at hand. For these reasons, I highly recommend Mr. Chowdhury.",
    url: "https://levelup.riipen.com/feedback_recipients/QVdMnWOb",
  },
];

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
