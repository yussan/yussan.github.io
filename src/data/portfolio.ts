export type PortfolioType = "Frontend" | "Backend" | "Fullstack";

export interface PortfolioItem {
  title: string;
  description: string;
  thumbnail: string;
  thumbnailAlt: string;
  role: string;
  type: PortfolioType;
  workDate: string;
  company: string;
  link?: string;
  teamSize: string;
  techStack: string[];
}

export const portfolioItems: PortfolioItem[] = [
  {
    title: "Company Profile and CMS for Jatelindo Perkasa Abadi",
    description:
      "With YNA Studio Tech, join Jatelindo Perkasa Abadi Web Project. Built Fullstack from scratch, Next JS Based for company profile and CMS, Go Based backend.",
    thumbnail:
      "/portfolio/jatelindo-web-1/1.png",
    thumbnailAlt: "Company Profile and CMS for Jatelindo Perkasa Abadi",
    role: "Senior Fullstack Engineer",
    type: "Fullstack",
    workDate: "Juli - Agustus 2026",
    company: "Jatelindo Perkasa Abadi",
    link: "https://jatelindo.co.id",
    teamSize: "4 people (1 product manager, 1 designer, 1 fullstack engineer, 1 qa)",
    techStack: ["TypeScript", "Javascript", "Go", "React", "Node.js", "PostgreSQL", "Docker", "MySQL", "Next.js", "Tailwind CSS", "REST API"],
  },
  // {
  //   title: "Social Community Platform",
  //   description:
  //     "Built engagement features and content workflows for a high-traffic community platform, focusing on performance and reliability.",
  //   thumbnail:
  //     "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80",
  //   thumbnailAlt: "Team collaborating around a digital product interface",
  //   role: "Frontend Lead",
  //   type: "Frontend",
  //   workDate: "June - August 2025",
  //   company: "Social Media Company",
  //   link: "",
  //   teamSize: "8 people",
  //   techStack: ["React", "TypeScript", "Design System", "GraphQL"],
  // },
  // {
  //   title: "API Gateway & Service Layer",
  //   description:
  //     "Designed secure APIs and service integrations for internal products, improving response consistency and reducing technical debt.",
  //   thumbnail:
  //     "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
  //   thumbnailAlt: "Server infrastructure in a data center",
  //   role: "Backend Engineer",
  //   type: "Backend",
  //   workDate: "January - March 2025",
  //   company: "Enterprise Client",
  //   link: "https://github.com/yussan",
  //   teamSize: "4 people",
  //   techStack: ["Go", "Echo", "MySQL", "Docker", "REST API"],
  // },
  // {
  //   title: "Merchant Analytics Portal",
  //   description:
  //     "Self-serve analytics for merchants to track revenue, refunds, and payout schedules with exportable reports.",
  //   thumbnail:
  //     "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  //   thumbnailAlt: "Laptop showing business analytics charts",
  //   role: "Frontend Engineer",
  //   type: "Frontend",
  //   workDate: "August - October 2024",
  //   company: "Confidential Fintech Client",
  //   link: "",
  //   teamSize: "5 people",
  //   techStack: ["Vue", "TypeScript", "Pinia", "Chart.js"],
  // },
  // {
  //   title: "Real-time Notification Service",
  //   description:
  //     "Event-driven notification service delivering in-app, email, and push messages with retries and delivery tracking.",
  //   thumbnail:
  //     "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
  //   thumbnailAlt: "Close-up of a circuit board",
  //   role: "Backend Engineer",
  //   type: "Backend",
  //   workDate: "May - July 2024",
  //   company: "SaaS Startup",
  //   link: "https://github.com/yussan",
  //   teamSize: "3 people",
  //   techStack: ["Go", "Redis", "PostgreSQL", "RabbitMQ", "Docker"],
  // },
  // {
  //   title: "Design System Rollout",
  //   description:
  //     "Migrated legacy interfaces to a shared component library, cutting UI inconsistencies and speeding up feature delivery.",
  //   thumbnail:
  //     "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=80",
  //   thumbnailAlt: "Designer working on interface components",
  //   role: "Frontend Engineer",
  //   type: "Frontend",
  //   workDate: "February - April 2024",
  //   company: "Social Media Company",
  //   link: "",
  //   teamSize: "7 people",
  //   techStack: ["React", "Storybook", "Tailwind CSS", "Figma"],
  // },
  // {
  //   title: "Logistics Tracking Platform",
  //   description:
  //     "Shipment tracking and exception management for a logistics operator, including driver assignment and status timelines.",
  //   thumbnail:
  //     "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
  //   thumbnailAlt: "Cargo containers at a shipping terminal",
  //   role: "Fullstack Engineer",
  //   type: "Fullstack",
  //   workDate: "September - December 2023",
  //   company: "Logistics Startup",
  //   link: "https://github.com/yussan",
  //   teamSize: "4 people",
  //   techStack: ["PHP", "Laravel", "MySQL", "Vue", "Docker"],
  // },
  // {
  //   title: "Internal Admin Console",
  //   description:
  //     "Operations console for support teams to manage users, permissions, and audit trails with role-based access.",
  //   thumbnail:
  //     "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
  //   thumbnailAlt: "Code editor open on a laptop",
  //   role: "Fullstack Engineer",
  //   type: "Fullstack",
  //   workDate: "March - June 2023",
  //   company: "Enterprise Client",
  //   link: "",
  //   teamSize: "5 people",
  //   techStack: ["TypeScript", "Next.js", "PostgreSQL", "Prisma"],
  // },
  // {
  //   title: "Healthcare Booking Flow",
  //   description:
  //     "Appointment booking and rescheduling flow for clinics, with calendar sync and automated reminders.",
  //   thumbnail:
  //     "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
  //   thumbnailAlt: "Doctor reviewing a schedule on a tablet",
  //   role: "Frontend Engineer",
  //   type: "Frontend",
  //   workDate: "November 2022 - February 2023",
  //   company: "Healthtech Client",
  //   link: "",
  //   teamSize: "6 people",
  //   techStack: ["React", "TypeScript", "Zod", "REST API"],
  // },
  // {
  //   title: "Authentication & SSO Service",
  //   description:
  //     "Central authentication service with SSO, session management, and rate limiting for multiple internal products.",
  //   thumbnail:
  //     "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
  //   thumbnailAlt: "Security concept with a padlock on a keyboard",
  //   role: "Backend Engineer",
  //   type: "Backend",
  //   workDate: "July - October 2022",
  //   company: "Enterprise Client",
  //   link: "https://github.com/yussan",
  //   teamSize: "3 people",
  //   techStack: ["Go", "Echo", "Redis", "OAuth2", "Docker"],
  // },
  // {
  //   title: "Marketplace Search Revamp",
  //   description:
  //     "Rebuilt catalog search with filters and typo tolerance, improving result relevance and query speed.",
  //   thumbnail:
  //     "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80",
  //   thumbnailAlt: "Busy retail storefront",
  //   role: "Fullstack Engineer",
  //   type: "Fullstack",
  //   workDate: "April - June 2022",
  //   company: "E-commerce Platform",
  //   link: "",
  //   teamSize: "5 people",
  //   techStack: ["Python", "Flask", "Elasticsearch", "React"],
  // },
  // {
  //   title: "Public Service Portal",
  //   description:
  //     "Accessible public-facing portal for government services, including document submission and status tracking.",
  //   thumbnail:
  //     "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
  //   thumbnailAlt: "Modern office workspace",
  //   role: "Frontend Engineer",
  //   type: "Frontend",
  //   workDate: "January - March 2022",
  //   company: "Government Agency",
  //   link: "",
  //   teamSize: "9 people",
  //   techStack: ["Angular", "TypeScript", "SCSS", "WCAG"],
  // },
];
