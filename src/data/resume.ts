export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  name: string;
  period: string;
  techStack: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  details: string;
}

export const PROFILE = {
  name: "Chhaya Patel",
  tagline: "Software Developer | Java | Spring Boot | Python | Gen AI, LLM & Agentic AI",
  location: "Thane, Maharashtra",
  phone: "+91 9321586478",
  email: "chhayapatel7022@gmail.com",
  summary:
    "Software Developer with over 2 years of experience building and maintaining web applications using Java, Spring Boot, Python, REST APIs, SQL, Gen AI, LLMs, Agentic AI, MySQL and MongoDB. Currently working at NETSPIDER INFOTECH INDIA LIMITED (NIIL), Ghatkopar, Mumbai, contributing to software development and automation using Git, Docker, Hugging Face and AI-assisted development tools including Claude. Contributed to a government welfare portal and a document scanning & verification system. B.Sc. in Information Technology (8.91 CGPA); currently pursuing M.Sc. in Data Science & Artificial Intelligence.",
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Java", "Python", "SQL", "JavaScript"],
  },
  {
    category: "Backend",
    items: ["Spring Boot", "REST APIs", "JSP", "Servlets"],
  },
  {
    category: "Frontend",
    items: ["HTML", "CSS"],
  },
  {
    category: "Databases",
    items: ["MySQL", "MongoDB", "Oracle 18c"],
  },
  {
    category: "Tools & Platforms",
    items: [
      "Git",
      "Docker",
      "VS Code",
      "IntelliJ IDEA",
      "Eclipse",
      "Visual Studio 2022",
      "SQL Developer",
      "NetBeans",
    ],
  },
  {
    category: "Gen AI & AI Tools",
    items: [
      "Generative AI",
      "LLMs",
      "Agentic AI",
      "Claude",
      "Hugging Face",
      "AI-assisted development and code automation",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Software Developer",
    company: "NETSPIDER INFOTECH INDIA LIMITED (NIIL)",
    location: "Ghatkopar, Mumbai",
    period: "July 2024 – Present",
    highlights: [
      "Joined as a Junior Developer in July 2024 and currently working as a Software Developer.",
      "Contributing to offshore software development projects.",
      "Developed and maintained application features using Java, Python and REST APIs.",
      "Used Git for version control and Docker for application/container workflows.",
      "Used Hugging Face, Claude and other AI tools to automate development tasks and improve coding productivity.",
      "Developed and maintained web application features for the Goa Construction Workers Welfare Portal, enabling worker registration, welfare service access, and applications for government benefits and claims.",
      "Implemented application forms, data handling and user-related functionalities with database integration.",
      "Contributed to a document scanning & verification system covering DPAS, DPSS, IQC, IADE and ARSH modules for application processing and claim verification.",
      "Collaborated with the development team to improve application performance and user experience.",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    name: "Smart Contact Manager",
    period: "May 2024 – September 2024",
    techStack: "Spring Boot, React, Next.js",
    highlights: [
      "Built a contact management application with full CRUD functionality to save, view, update and delete contacts.",
      "Strengthened full-stack web development fundamentals through a real-world application.",
    ],
  },
  {
    name: "HikeUp — Job Portal",
    period: "February 2024 – March 2024",
    techStack: "Core Java, JSP, Servlets, SQL, HTML, CSS, JavaScript",
    highlights: [
      "Built a job portal with Admin, Recruiter and Job Seeker modules.",
      "Recruiters could post vacancies; job seekers could search and apply for suitable roles; admin could view and edit user information.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "M.Sc. Data Science & Artificial Intelligence",
    details: "Pursuing",
  },
  {
    degree: "B.Sc. Information Technology",
    details: "Ramniranjan Jhunjhunwala College, Mumbai University, 2024 | 8.91 CGPA",
  },
];

export const CERTIFICATIONS: string[] = ["CCC (Course on Computer Concepts)"];
