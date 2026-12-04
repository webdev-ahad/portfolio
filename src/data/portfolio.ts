import type { LucideIcon } from "lucide-react";
import {
  Atom,
  ArrowUpRight,
  Braces,
  Code2,
  CodeXml,
  FileJson,
  GitBranch,
  Github,
  Layout,
  LayoutGrid,
  Linkedin,
  MessageCircle,
  Sparkles,
  Wind,
} from "lucide-react";

export type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export type Project = {
  title: string;
  description: string;
  imageUrl?: string;
  darkOverlay?: boolean;
  tags: string[];
  liveUrl?: string;
  codeUrl?: string;
  highlights?: string[];
  highlightsLine?: string;
  hardestPart?: string;
};

export type SkillItem = {
  name: string;
  useCase: string;
  icon: LucideIcon;
};

export type ServiceItem = {
  title: string;
  description: string;
};

export type ExperienceItem = {
  title: string;
  company: string;
  period: string;
  bullets: string[];
};

export const portfolio = {
  name: "Ahad Suleman",
  initials: "AS",
  role: "Frontend Developer",
  location: "Karachi, Pakistan",
  logo: "/favicon.png",
  summary:
    "Frontend Developer - I turn Figma designs into fast, responsive React apps that clients actually enjoy using. 10+ projects shipped, focused on e-commerce, dashboards and AI tools.",
  email: "ahad.suleman.spts@gmail.com",
  whatsappUrl: "https://wa.me/923112440828",
  availability: "Available for freelance + internship + junior roles",
  heroBadge: "Available for freelance + junior roles",
  resumeUrl: "/ahad_suleman_resume.pdf",
  heroProofStack: ["React", "TypeScript", "Tailwind", "Vite"],
  heroProofShipped: "10+ Projects Shipped",
  socials: [
    { label: "GitHub", href: "https://github.com/webdev-ahad", icon: Github },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ahad-suleman-269946370/",
      icon: Linkedin,
    },
    {
      label: "WhatsApp",
      href: "https://wa.me/923112440828",
      icon: MessageCircle,
    },
  ] satisfies SocialLink[],
  quickStats: [
    { label: "Projects", value: "10+" },
    { label: "Core stack", value: "React + TypeScript" },
    { label: "Focus", value: "UI + UX + Performance" },
    { label: "Availability", value: "Open to work" },
  ],
  services: [
    {
      title: "Landing Page",
      description: "Fast, SEO-friendly, responsive",
    },
    {
      title: "Dashboard / Web App",
      description: "React + Charts + State",
    },
    {
      title: "E-commerce UI",
      description: "Product pages, Cart, Search",
    },
  ] satisfies ServiceItem[],
  currentlyLearning: ["Next.js", "Advanced TypeScript"],
  skills: [
    {
      name: "HTML / CSS",
      useCase: "Semantic, Flex/Grid, Responsive layouts",
      icon: CodeXml,
    },
    {
      name: "JavaScript",
      useCase: "ES6+, DOM, Fetch API",
      icon: Code2,
    },
    {
      name: "React",
      useCase: "SPAs, Hooks, Router",
      icon: Atom,
    },
    {
      name: "TypeScript",
      useCase: "Type-safe components",
      icon: Braces,
    },
    {
      name: "Tailwind CSS",
      useCase: "Responsive layouts, Utility-first",
      icon: Wind,
    },
    {
      name: "Bootstrap",
      useCase: "Rapid responsive UI",
      icon: LayoutGrid,
    },
    {
      name: "APIs and Data",
      useCase: "JSON, XML, REST APIs Integration",
      icon: FileJson,
    },
    {
      name: "Git and GitHub",
      useCase: "Version control, Collaboration",
      icon: GitBranch,
    },
  ] satisfies SkillItem[],
  alsoFamiliar: "Also familiar: PHP, MySQL, MSSQL",
  projects: [
    {
      title: "Nexus Store",
      description:
        "Gaming ecommerce frontend with product pages, cart interactions, search, and responsive layouts.",
      imageUrl: "/projects/nexus-store.png",
      tags: ["React", "TypeScript", "Tailwind CSS", "React Router"],
      liveUrl: "https://nexus-store-neon.vercel.app",
      codeUrl: "https://github.com/webdev-ahad/nexus-store",
      highlightsLine: "12+ product pages, cart + search, 100% responsive",
      hardestPart: "Cart state + responsive product grid.",
    },
    {
      title: "NeuralFlow",
      description:
        "AI chatbot frontend with multi-conversation chat, persistent history, and polished interactions.",
      imageUrl: "/projects/neuralflow.png",
      tags: ["React", "TypeScript", "Tailwind CSS", "Vite", "Local Storage"],
      liveUrl: "https://neuralflow-eight-khaki.vercel.app",
      codeUrl: "https://github.com/webdev-ahad/neuralflow",
      highlightsLine: "Multi-chat, localStorage persistence, keyboard shortcuts",
      hardestPart: "Managing chat state without a backend.",
    },
    {
      title: "NeuroSpend",
      description:
        "Premium personal finance dashboard with analytics, budgeting tools, expense tracking, and multi-currency support inspired by modern fintech applications.",
      imageUrl: "/projects/neurospend.png",
      tags: ["React", "TypeScript", "Vite", "Recharts", "LocalStorage"],
      liveUrl: "https://neurospend-two.vercel.app",
      codeUrl: "https://github.com/webdev-ahad/neurospend",
      highlightsLine: "Charts, budgeting, multi-currency, light/dark mode",
      hardestPart: "Chart data + dark/light theme sync.",
    },
    {
      title: "TaskFlow",
      description:
        "Team task management dashboard with Kanban drag & drop, Board / List / Calendar views, real stats, team assignment, and dark mode.",
      imageUrl: "/projects/taskflow.png",
      tags: ["React", "TypeScript", "Tailwind", "localStorage"],
      liveUrl: "https://taskflow-plum-five.vercel.app",
      codeUrl: "https://github.com/webdev-ahad/taskflow",
      highlightsLine: "Kanban drag & drop, Board / List / Calendar, Real stats from data, Dark mode",
      hardestPart: "Drag & drop state + keeping all stats in sync with localStorage.",
    },
    // {
    //   title: "Lawyer Booking System",
    //   description:
    //     "Responsive lawyer booking website with clean sections, smooth browsing, and a focused layout.",
    //   imageUrl: "/projects/lawyer-website.png",
    //   darkOverlay: true,
    //   tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "PHP"],
    //   codeUrl: "https://github.com/webdev-ahad/lawyer-booking-system",
    //   highlights: ["Clean layout", "Booking-focused flow", "Responsive sections"],
    // },
  ] satisfies Project[],
  experience: [
    {
      title: "Frontend Developer (Learner/Intern)",
      company: "Self-driven projects",
      period: "2024 — Present",
      bullets: [
        "Built responsive UI with React + Tailwind and component-driven structure.",
        "Improved page performance and UX with clean layouts and reusable patterns.",
        "Worked with Git, branches, and iterative development.",
      ],
    },
  ] satisfies ExperienceItem[],
  featureIcons: [
    { icon: Layout, title: "Clean UI", text: "Sharp layouts and visual hierarchy." },
    { icon: Code2, title: "Typed Code", text: "Structured, maintainable frontend." },
    { icon: Sparkles, title: "UX Polish", text: "Smooth, responsive interactions." },
    { icon: ArrowUpRight, title: "Fast Delivery", text: "Reusable components, shipped cleanly." },
  ],
} as const;
