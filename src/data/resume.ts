export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  coursework: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export const RESUME_DATA = {
  name: "Takshak Singhania",
  hindiName: {
    first: "तक्षक",
    last: "सिंघानिया",
  },
  role: "Software Engineer",
  subRole: "Full-Stack Products • Backend Systems • Interaction Design",
  location: "Bhopal, India",
  coordinates: "23.2599° N, 77.4126° E",
  contact: {
    email: "takshaksinghania1@gmail.com",
    phone: "(+91) 9351595646",
    github: "https://github.com/TakshakSinghania",
    linkedin: "https://www.linkedin.com/in/takshak-singhania/",
    codechef: "https://www.codechef.com/users/takshak19",
  },
  summary:
    "ECE undergraduate at IIIT Bhopal building full-stack applications and backend systems with TypeScript, React, Node.js, PostgreSQL and Redis. Hands-on project work in distributed job processing, concurrency control, database design and real-time features, verified with automated tests.",
  education: [
    {
      institution: "Indian Institute of Information Technology, Bhopal",
      degree: "B.Tech. in Electronics and Communication Engineering",
      period: "Sep 2023 – Jun 2027",
      coursework: [
        "Data Structures and Algorithms",
        "Object-Oriented Programming",
        "Operating Systems",
        "DBMS",
      ],
    },
  ] as EducationItem[],
  experience: [
    {
      role: "Web Development Lead (part-time)",
      organization: "Axios Development Club, IIIT Bhopal",
      period: "Sep 2025 – Present",
      highlights: [
        "Lead a 6-member team in Agile sprints, maintaining code quality through GitHub pull-request reviews and CI checks.",
        "Automated build and deployment workflows with GitHub Actions.",
      ],
    },
    {
      role: "Full Stack Engineer Intern",
      organization: "ZeTheta Algorithms Pvt Ltd",
      period: "Sep 2026 – Nov 2026",
      highlights: [
        "Developed a multi-step loan application form across the frontend and backend.",
        "Built a custom API integration as part of a full-stack engineering assignment.",
      ],
    },
  ] as ExperienceItem[],
  skills: [
    {
      title: "Languages",
      skills: ["TypeScript", "JavaScript", "SQL", "Python", "C/C++"],
    },
    {
      title: "Frontend",
      skills: ["React", "Next.js", "TanStack Query", "Zustand", "Tailwind CSS", "Vite", "HTML", "CSS"],
    },
    {
      title: "Backend",
      skills: [
        "Node.js",
        "Express",
        "REST APIs",
        "WebSockets (Socket.IO)",
        "Zod validation",
        "JWT and session auth",
        "RBAC",
      ],
    },
    {
      title: "Databases",
      skills: ["PostgreSQL", "Redis", "Prisma ORM", "schema design", "indexing", "transactions", "migrations"],
    },
    {
      title: "Testing & tools",
      skills: [
        "Vitest",
        "Jest",
        "Supertest",
        "React Testing Library",
        "Git",
        "GitHub Actions (CI/CD)",
        "Docker",
        "macOS/Unix",
      ],
    },
    {
      title: "Core concepts",
      skills: [
        "Data Structures & Algorithms",
        "Graph Algorithms",
        "OOP",
        "Concurrency Control",
        "Distributed Systems",
      ],
    },
  ] as SkillCategory[],
  achievements: [
    { headline: "300+ problems solved", platform: "LeetCode" },
    { headline: "3-star rating", platform: "CodeChef, peak rating 1779" },
  ],
};
