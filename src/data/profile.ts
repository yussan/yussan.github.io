export const profile = {
  name: "Yusuf Akhsan Hidayat",
  shortName: "Yusuf Idayat",
  role: "Senior Fullstack Engineer",
  email: "business.yussan@gmail.com",
  whatsapp: "+62 85645777298",
  whatsappLink: "https://wa.me/6285645777298",
  cvUrl: "https://drive.google.com/file/d/1xCEQ5kUpH8p-aJKNz84qXv3s-s3nAN4e/view?usp=share_link",
  github: "https://github.com/yussan",
  linkedin: "https://www.linkedin.com/in/yussan",
  x: "https://x.com/yussanid",
  location: {
    country: "Indonesia",
    timezone: "Asia/Jakarta",
    timezoneLabel: "GMT+7",
    timezoneName: "WIB",
  },
  bio: [
    "Full-Stack Engineer with 10 years of experience building high-concurrency, secure web applications across Fintech (5+ years) and Social Media (4+ years). I specialize in engineering scalable web architectures using TypeScript, React, Next.js, Node.js, PHP, Python, Golang and multi-database systems.",
    "Proven track record of delivering resilient APIs, optimizing complex frontend performance, and reducing technical debt. Passionate about tech leadership, AI tooling, and technical content creation — sharing insights via open-source repos, technical articles, and YouTube tutorials.",
  ],
  stats: [
    { value: "10+", label: "Years experience" },
    { value: "5+", label: "Years in fintech" },
    { value: "4+", label: "Years in social" },
  ],
} as const;

export const skillGroups = [
  {
    label: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Go", "PHP"],
  },
  {
    label: "Frontend",
    items: ["React", "Vue", "Svelte", "Angular", "Design Systems"],
  },
  {
    label: "Backend",
    items: ["Echo", "Flask", "Nest JS", "Laravel", "Express", "FastAPI", "Node.js"],
  },
  {
    label: "Data",
    items: ["MySQL", "MongoDB", "PostgreSQL", "Redis", "ElasticSearch"],
  },
  {
    label: "Platform",
    items: ["Docker", "Git", "CI/CD", "AWS", "GCP", "Vercel", "Ubuntu", "Nginx", "Apache"],
  },
] as const;
