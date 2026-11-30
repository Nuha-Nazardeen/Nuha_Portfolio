import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiGit,
  SiNodedotjs,
  SiVite,
  SiFigma,
  SiPhp,
  SiPython,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiExpress,
  SiDjango,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import type { IconType } from "react-icons";
import {
  profileImage,
  techoraImage,
  agrigrowthrateImage,
  liveonImage,
  resolveXImage,
  cvPdf,
} from "@/assets";

/* =========================================
   PERSONAL INFORMATION
========================================= */

export const site = {
  name: "Nuha Nazardeen",
  role: "Full-Stack Developer ",
  bio: "Computer Science and Technology undergraduate at Uva Wellassa University, passionate about building responsive web applications and practical software solutions using modern web technologies.",
  email: "nuhanazardeen1234@gmail.com",
  location: "Sri Lanka",
  cvUrl: cvPdf,
  avatar: profileImage,
  // Add your Formspree endpoint after creating a Formspree form.
  formspreeEndpoint: "",
};

/* =========================================
   ABOUT ME
========================================= */

export const about = {
  paragraphs: [
    "I am a Computer Science and Technology undergraduate at Uva Wellassa University with hands-on experience in frontend and full-stack development through individual and collaborative projects.",
    "I have worked with technologies including React.js, Next.js, TypeScript, Node.js, Express.js, PHP, and MongoDB. My academic projects have helped me gain experience in building user interfaces, developing application functionality, working with databases, and testing software.",
    "I enjoy learning new technologies, solving practical problems, and collaborating with others to build useful applications. I am currently looking for an opportunity to strengthen my full-stack development skills through real-world industry experience.",
  ],
};

/* =========================================
   PROJECTS
========================================= */

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tags: string[];
  image: string;
  demo?: string;
  github: string;
  status?: string;
};

export const projects: Project[] = [
  {
    title: "Techora",
    subtitle: "Full-Stack Web Application / Academic & Career Platform",
    description:
      "A collaborative academic and career management platform designed to help IT undergraduates manage academic progress, career roadmaps, projects, and workloads. Contributed to authentication, role-based access, dashboard development, and software testing.",
    highlights: [
      "Full-Stack MERN Architecture with TypeScript",
      "Framer Motion / Motion UI Animations",
      "Session & Role-Based Access (Student & Admin)",
      "MongoDB Atlas & GridFS File Storage",
    ],
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Motion (Framer)",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
    ],
    image: techoraImage,
    demo: "https://it-path-theta.vercel.app/",
    github: "https://github.com/Nuha-Nazardeen/IT_Path",
  },
  {
    title: "AgriGrowthRate",
    subtitle: "Full-Stack Web Application / Smart Agriculture Platform",
    description:
      "A collaborative smart agriculture platform connecting farmers, consumers, and retailers through a multilingual web application. Focused on developing the administrator dashboard and contributing to related frontend and backend functionality.",
    highlights: [
      "Multi-Role Smart Agriculture & Admin Dashboard",
      "Real-Time Updates with Socket.IO & Recharts",
      "Stripe Payments & Google OAuth Authentication",
      "AWS Cloud Infrastructure (S3 & DynamoDB) & AI Workflows",
    ],
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Node.js",
      "Express.js",
      "Socket.IO",
      "Stripe",
      "AWS Cloud",
      "AWS S3",
      "DynamoDB",
    ],
    image: agrigrowthrateImage,
    demo: "",
    github: "https://github.com/jayakulan/AgriGrowthRate-Frontend",
  },
  {
    title: "LiveOn",
    subtitle: "Full-Stack Web Application / Blood Donation Management System",
    description:
      "A blood donation management system built with a React frontend and PHP/SQL backend. Created responsive user interfaces and workflows for donor registration, blood availability tracking, hospital requests, and automated donor reminders.",
    highlights: [
      "Donor, Hospital, MRO & Admin Dashboards",
      "MySQL Relational Database & Cron Reminders",
      "OTP Verification & Alerts via PHPMailer",
      "PDF Donor Cards & Reports via Dompdf",
    ],
    tags: [
      "React.js",
      "Vite",
      "JavaScript",
      "Flowbite React",
      "PHP",
      "MySQL / SQL",
      "PHPMailer",
      "Dompdf",
    ],
    image: liveonImage,
    demo: "",
    github: "https://github.com/Jbenash/LiveOn-BloodDonationSystem",
  },
  {
    title: "ResolveX",
    subtitle: "Enterprise Web Application / IT Service Management Platform",
    description:
      "An individual full-stack project currently in progress, focused on building an enterprise IT service management platform for handling incidents, service requests, and support workflows. The planned system includes employee, support agent, and administrator roles.",
    highlights: [
      "Enterprise IT Service Management (ITSM)",
      "Incident & Service Request Workflows",
      "Employee, Support Agent & Admin Roles",
      "Spring Security & PostgreSQL Persistence",
    ],
    tags: [
      "React",
      "TypeScript",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Spring Security",
    ],
    image: resolveXImage,
    status: "In Progress",
    github: "",
  },
];

/* =========================================
   TECHNICAL SKILLS
========================================= */

export type Skill = {
  name: string;
  Icon: IconType;
  color: string;
};

export type SkillCategory = {
  title: "Languages" | "Frameworks" | "Tools";
  items: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    items: [
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", Icon: SiCss, color: "#1572B6" },
      { name: "Java", Icon: FaJava, color: "#F89820" },
      { name: "Python", Icon: SiPython, color: "#3776AB" },
      { name: "PHP", Icon: SiPhp, color: "#777BB4" },
    ],
  },
  {
    title: "Frameworks",
    items: [
      { name: "React.js", Icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", Icon: SiNextdotjs, color: "currentColor" },
      { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Express.js", Icon: SiExpress, color: "currentColor" },
      { name: "Django", Icon: SiDjango, color: "#44B78B" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "Vite", Icon: SiVite, color: "#646CFF" },
      { name: "Figma", Icon: SiFigma, color: "#F24E1E" },
    ],
  },
];

export const skills: Skill[] = skillCategories.flatMap((category) => category.items);

/* =========================================
   SOCIAL LINKS
========================================= */

export const socials = [
  {
    name: "GitHub",
    href: "https://github.com/Nuha-Nazardeen",
    Icon: FiGithub,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/nuha-nazardeen/",
    Icon: FiLinkedin,
  },
  {
    name: "Email",
    href: "mailto:nuhanazardeen1234@gmail.com",
    Icon: FiMail,
  },
];

/* =========================================
   NAVIGATION
========================================= */

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
