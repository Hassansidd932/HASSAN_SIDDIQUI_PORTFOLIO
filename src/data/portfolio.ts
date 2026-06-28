export const siteConfig = {
  name: "Muhammad Hassan Siddiqui",
  title: "Electrical Engineering Student",
  tagline: "Designing intelligent hardware, resilient systems, and elegant digital experiences.",
  location: "Islamabad, Pakistan",
  email: "hassan@example.com",
  resumeUrl: "/resume.pdf",
  socialLinks: [
    { label: "GitHub", href: "https://github.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Email", href: "mailto:hassan@example.com" },
  ],
};

export const skills = [
  {
    category: "Electrical Engineering",
    items: ["Circuit Design", "Embedded Systems", "Power Electronics", "Signal Processing"],
  },
  {
    category: "Programming",
    items: ["TypeScript", "Python", "C/C++", "MATLAB"],
  },
  {
    category: "AI",
    items: ["Machine Learning", "Computer Vision", "Prompt Engineering", "Automation"],
  },
  {
    category: "Embedded Systems",
    items: ["Microcontrollers", "RTOS", "PCB Design", "IoT"],
  },
  {
    category: "Web Development",
    items: ["Next.js", "Tailwind CSS", "Node.js", "Supabase"],
  },
  {
    category: "Tools",
    items: ["AutoCAD", "KiCad", "Figma", "Git", "Linux"],
  },
];

export const experience = [
  {
    role: "Electronics Intern",
    company: "NEXUS Labs",
    period: "2024 — Present",
    description: "Built and tested sensor-driven prototypes for industrial monitoring systems and documented hardware validation results.",
  },
  {
    role: "Research Assistant",
    company: "Smart Energy Lab",
    period: "2023 — 2024",
    description: "Developed control algorithms and simulation models for low-power energy systems with a strong focus on data-driven optimization.",
  },
];

export const education = [
  {
    school: "National University of Sciences and Technology",
    degree: "B.E. Electrical Engineering",
    period: "2022 — 2026",
    description: "Focused on power systems, signal processing, embedded electronics, and human-centered product design.",
  },
  {
    school: "Govt. College for Boys",
    degree: "FSc Pre-Engineering",
    period: "2020 — 2022",
    description: "Built a strong foundation in mathematics, physics, and scientific problem solving.",
  },
];

export const projects = [
  {
    slug: "smart-grid-simulator",
    title: "Smart Grid Simulator",
    summary: "An interactive platform for visualizing energy flow and optimizing distributed load balancing.",
    description: "This project combines real-time data modeling, embedded sensing, and a polished dashboard to translate electrical engineering concepts into a clear and interactive experience.",
    technologies: ["Next.js", "TypeScript", "Python", "MATLAB"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
    image: "/project-1.svg",
    gallery: ["/project-1.svg", "/project-2.svg", "/project-3.svg"],
    futureUpdates: ["Add live telemetry integrations", "Expand simulation scenarios", "Improve mobile UX"],
  },
  {
    slug: "wearable-health-monitor",
    title: "Wearable Health Monitor",
    summary: "A low-power embedded device and web dashboard for collecting physiological signals and trends.",
    description: "The system combines low-power hardware sensing with a modern frontend, making complex biomedical data easier to understand and share.",
    technologies: ["C++", "ESP32", "React", "Supabase"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    featured: true,
    image: "/project-2.svg",
    gallery: ["/project-2.svg", "/project-3.svg", "/project-1.svg"],
    futureUpdates: ["Add anomaly detection", "Support cloud sync", "Ship a companion mobile app"],
  },
];

export const blogPosts = [
  {
    slug: "building-embedded-systems",
    title: "Building Reliable Embedded Systems",
    excerpt: "A concise guide to architecture decisions, debugging loops, and thoughtful validation for student hardware projects.",
    publishedAt: "May 12, 2026",
  },
  {
    slug: "designing-for-clarity",
    title: "Designing for Clarity in Technical Products",
    excerpt: "How a strong visual language turns complex engineering work into intuitive software experiences.",
    publishedAt: "April 21, 2026",
  },
];
