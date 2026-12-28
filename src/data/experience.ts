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
