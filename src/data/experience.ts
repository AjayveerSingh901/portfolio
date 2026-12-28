export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  employmentType: string;
  location: string;
  mode: string;
  dateRange: string;
  duration: string;
  bullets: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "freelance",
    role: "Freelance Full-Stack & Mobile Developer",
    company: "Independent Projects & Client Work",
    employmentType: "Freelance",
    location: "Noida, India",
    mode: "Remote",
    dateRange: "Jul 2025 – Present",
    duration: "Ongoing",
    bullets: [
      "Designed, built, and deployed responsive web applications and mobile products end-to-end using Next.js, React, React Native, TypeScript, and Tailwind CSS.",
      "Implemented backend APIs, database-backed authentication, cloud storage (MongoDB Atlas, SQLite, AWS S3), and automated CI checks for reliable launches.",
      "Managed scoping, UI/UX iteration, real-device testing, and production deployments on Vercel, Render, and GitHub Pages.",
    ],
  },
  {
    id: "tech-titans",
    role: "Full Stack Developer Intern",
    company: "Tech Titans Company",
    employmentType: "Internship",
    location: "Noida, India",
    mode: "On-site",
    dateRange: "Jan 2025 – Jun 2025",
    duration: "6 mos",
    bullets: [
      "Built and maintained responsive full-stack web features across frontend UI components and REST APIs for startup product workflows.",
      "Integrated backend endpoints and database operations (CRUD, validation, auth/state handling) to support reliable end-to-end user flows.",
      "Collaborated directly with a lean on-site engineering team to debug issues, refine UI/UX responsiveness, and ship iterative product updates.",
    ],
  },
];
