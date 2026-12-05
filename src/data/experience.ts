export type EmploymentType = "fulltime" | "freelance";

export interface ExperienceItem {
  employment: EmploymentType;
  company: string;
  jobTitle: string;
  role: string;
  description: string;
  period: string;
  logo: string;
  logoAlt: string;
  current?: boolean;
}

export const experienceItems: ExperienceItem[] = [
  {
    employment: "fulltime",
    company: "PT. Fintek Karya Nusantara (LinkAja)",
    jobTitle: "Senior Frontend Engineer",
    role: "Frontend",
    description:
      "Leading frontend delivery for high-traffic fintech products — building secure payment flows, improving performance, and raising the bar for component quality across teams.",
    period: "Feb 2022 — Present",
    logo: "/experience/linkaja.jpg",
    logoAlt: "LinkAja logo",
    current: true,
  },
  {
    employment: "fulltime",
    company: "PT. Fintek Karya Nusantara (LinkAja)",
    jobTitle: "Frontend Engineer",
    role: "Frontend",
    description:
      "Shipped customer-facing fintech features and internal dashboards, working closely with design and backend to keep releases fast and reliable.",
    period: "Apr 2020 — Feb 2022",
    logo: "/experience/linkaja.jpg",
    logoAlt: "LinkAja logo",
  },
  {
    employment: "freelance",
    company: "Code & Rock Software",
    jobTitle: "Front-End Engineer (Freelance)",
    role: "Frontend",
    description:
      "Delivered responsive web interfaces for client products, translating designs into maintainable components and improving frontend performance.",
    period: "Apr 2024 — 2025",
    logo: "/experience/code-and-rock.jpg",
    logoAlt: "Code & Rock Software logo",
  },
  {
    employment: "fulltime",
    company: "Sebangsa Network",
    jobTitle: "JavaScript Engineer",
    role: "Frontend",
    description:
      "Built and maintained the social platform's web experience, focusing on engagement features, performance, and long-term maintainability.",
    period: "Jul 2015 — 2020",
    logo: "/experience/sebangsa.png",
    logoAlt: "Sebangsa Network logo",
  },
  {
    employment: "freelance",
    company: "PT IAM Mitra Mandiri (Pinopi)",
    jobTitle: "Web Fullstack Engineer (Freelance)",
    role: "Fullstack",
    description:
      "Developed end-to-end web features across the stack, from data models and APIs to the user interface.",
    period: "Mar — May 2018",
    logo: "/experience/pinopi.jpg",
    logoAlt: "Pinopi logo",
  },
  {
    employment: "freelance",
    company: "Aidpost",
    jobTitle: "Web Fullstack Engineer (Freelance)",
    role: "Fullstack",
    description:
      "Contributed to a social platform for social good, building features across the frontend and backend.",
    period: "2015 — 2017",
    logo: "/experience/aidpost.png",
    logoAlt: "Aidpost logo",
  },
  {
    employment: "fulltime",
    company: "YMG",
    jobTitle: "Founder + Research & Development",
    role: "Product",
    description:
      "Founded and led product research and development, exploring new ideas and turning them into working web products.",
    period: "Apr 2015 — Present",
    logo: "/experience/ymg.png",
    logoAlt: "YMG logo",
    current: true,
  },
  {
    employment: "fulltime",
    company: "Universitas Amikom",
    jobTitle: "Practicum Assistant",
    role: "Education",
    description:
      "Assisted courses including Operating Systems (Linux), Hardware & Software, Web Programming, and Computer Graphics.",
    period: "Jul 2012 — Aug 2014",
    logo: "/experience/amikom.png",
    logoAlt: "Universitas Amikom logo",
  },
];
