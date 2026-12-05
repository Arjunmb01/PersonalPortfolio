import { config } from "@/config";
import { portfolioContent } from "@/lib/content";

export const identity = {
  name: config.developer.fullName,
  firstName: config.developer.name,
  role: config.developer.title,
  intro: config.about.description,
  location: config.social.location,
  email: config.contact.email,
  phone: portfolioContent.personalInfo.phone,
  github: config.contact.github,
  linkedin: config.contact.linkedin,
};

export const heroPhrases = [
  "Full-stack developer",
  "React, Next.js & TypeScript",
  "Node.js & Django REST Framework",
] as const;

export const stats = [
  { value: 45, suffix: "+", label: "REST APIs in production" },
  { value: 4, suffix: "", label: "Razorpay platforms" },
  { value: 20, suffix: "%", label: "Faster API responses" },
  { value: 24, suffix: "%", label: "Less manual refund work" },
];

export type ProjectKind =
  "cashflow" | "medixflow" | "infinitytech" | "hirezap" | "ssk" | "chatify";
export type CaseStudy = {
  title: string;
  context: string;
  description: string;
  technologies: string[];
  github: string;
  live?: string;
  image?: string;
  kind: ProjectKind;
  metrics: { value: string; label: string }[];
};
const current = (
  title: string,
  kind: ProjectKind,
  metrics: CaseStudy["metrics"] = [],
): CaseStudy => {
  const project = config.projects.find((item) => item.title === title)!;
  return {
    title: project.title,
    context: project.category,
    description: project.description,
    technologies: project.technologies.split(", "),
    github: project.githubUrl,
    live: project.liveUrl,
    image: project.image,
    kind,
    metrics,
  };
};

// Current homepage copy/links are retained; the two additions use the reference.
export const caseStudies: CaseStudy[] = [
  {
    title: "Cashflow",
    context: "Digital lending platform, White Dart",
    kind: "cashflow",
    description:
      "The borrower journey from KYC to repayment. I built the APIs behind approvals, role-based access, and dashboards, plus the Razorpay repayment and refund flows with webhook reconciliation.",
    technologies: [
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "AWS",
      "Docker",
    ],
    github: identity.github,
    metrics: [
      { value: "45+", label: "REST APIs" },
      { value: "20%", label: "Faster responses" },
      { value: "4", label: "Razorpay platforms" },
    ],
  },
  current("MedixFlow", "medixflow", [
    { value: "40+", label: "REST APIs" },
    { value: "3", label: "Tenant portals" },
  ]),
  current("SSK Handlooms", "ssk", [
    { value: "4", label: "Pages" },
    { value: "20", label: "Days to launch" },
    { value: "80", label: "Lighthouse score" },
  ]),
  current("InfinityTech", "infinitytech", [
    { value: "24%", label: "Less manual refund work" },
  ]),
  {
    title: "HireZap",
    context: "Job portal and interview platform, team project",
    kind: "hirezap",
    description:
      "I contributed the Django REST backend across the Candidate, Recruiter, and Admin portals. Sessions use JWT in HttpOnly cookies, with Redis-backed OTP verification.",
    technologies: [
      "Python",
      "Django REST",
      "PostgreSQL",
      "Redis",
      "JWT",
      "React",
    ],
    github: identity.github,
    metrics: [{ value: "3", label: "Portals" }],
  },
  current("Chatify", "chatify"),
];
