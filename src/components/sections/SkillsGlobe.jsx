"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Lock,
  Network,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Wrench,
  Workflow,
} from "lucide-react";

const SKILL_CATEGORIES = [
  {
    id: "languages",
    title: "Languages & CS Core",
    shortLabel: "Core & CS",
    skills: [
      "JavaScript (ES6+)",
      "TypeScript",
      "Python",
      "Java (OOP)",
      "C/C++",
      "Dart",
      "SQL",
      "Data Structures & Algorithms",
    ],
  },
  {
    id: "frontend",
    title: "Frontend & UI",
    shortLabel: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Ant Design",
      "Reusable Component Architecture",
      "Responsive UI",
    ],
  },
  {
    id: "mobile",
    title: "Mobile App Dev",
    shortLabel: "Mobile",
    skills: [
      "Flutter",
      "Dart",
      "Firebase Phone OTP Auth",
      "Cloud Firestore",
      "Responsive UI & API Integration",
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    shortLabel: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs (HTTP/JSON)",
      "FastAPI",
      "Flask",
      "Role-Based Access Control (RBAC)",
      "Authentication",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    shortLabel: "Databases",
    skills: [
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "MongoDB",
      "Supabase",
      "Relational Schema Design",
      "SQL Queries & Database Triggers",
    ],
  },
  {
    id: "ai",
    title: "AI & Optimization",
    shortLabel: "AI & Opt",
    skills: [
      "LLM APIs (OpenAI, Gemini, Groq)",
      "Google OR-Tools (CP-SAT)",
      "Prompt Engineering",
      "AI-Assisted Coding Workflows",
    ],
  },
  {
    id: "tools",
    title: "Tools & Cloud",
    shortLabel: "Tools",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Nginx",
      "Linux",
      "Vercel",
      "Debugging & Testing",
    ],
  },
];

function SkillLogo({ name }) {
  switch (name) {
    case "JavaScript (ES6+)":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path
            d="M10.4 17.6c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.2-.7c.2.4.5.6.8.6.4 0 .7-.2.7-.8v-4.9h1.4v4.8zm3.7 2.1c-1.3 0-2.2-.6-2.7-1.5l1.2-.7c.3.5.7.9 1.5.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1-1.8-2.2 0-1.1.8-1.9 2.1-1.9.9 0 1.6.3 2.1 1.2l-1.1.7c-.3-.5-.5-.6-.9-.6-.4 0-.7.3-.7.6 0 .4.3.6.9.9l.4.2c1.3.6 2 1.1 2 2.3 0 1.3-1 2-2.5 2z"
            fill="#111827"
          />
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#3178C6" />
          <path
            d="M13 13.5H10.5V20H8.7v-6.5H6.2V12H13v1.5zm5.8 4.4c0 1.3-1 2.2-2.6 2.2-1 0-1.9-.3-2.5-.9l.9-1.1c.5.4 1 .7 1.6.7.6 0 .9-.2.9-.6 0-.4-.3-.6-1.1-.9-.9-.4-1.9-.8-1.9-2.1 0-1.2 1-2.1 2.4-2.1.9 0 1.7.3 2.2.8l-.8 1.1c-.4-.3-.9-.5-1.4-.5s-.8.2-.8.5c0 .4.3.6 1.1.9 1 .4 2 .9 2 2.1z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "Python":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path
            d="M12 2c-3 0-2.8 1.3-2.8 1.3v1.4h2.9v.5H7.9S5 4.9 5 8c0 3.1 2.5 3 2.5 3h1.5V9.5s-.1-1.5 1.5-1.5h2.6s1.4 0 1.4-1.4V3.5S14.7 2 12 2zm-1.6 1.2a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2z"
            fill="#3776AB"
          />
          <path
            d="M12 22c3 0 2.8-1.3 2.8-1.3v-1.4h-2.9v-.5h4.2S19 19.1 19 16c0-3.1-2.5-3-2.5-3H15v1.5s.1 1.5-1.5 1.5h-2.6s-1.4 0-1.4 1.4v3.1S9.3 22 12 22zm1.6-1.2a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2z"
            fill="#FFD43B"
          />
        </svg>
      );
    case "Java (OOP)":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path
            d="M9.5 17.5c-2.5.7 1.5 2.1 5.3.8m-4.8-2.3c-1.8.6 1.2 1.7 4.2.7M13.5 4c1.3 1.8-1.2 3.1-.5 4.9.5 1.1 2.1 1.7 1 3.6"
            fill="none"
            stroke="#EA2D2E"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M7 19.5c3.5.9 8.2.9 10.6-.2"
            fill="none"
            stroke="#5382A1"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "C/C++":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" />
          <path
            d="M12.8 14.5a3.2 3.2 0 1 1 0-5"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M15.5 12h3m-1.5-1.5v3" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "Dart":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path d="M6 7l6-4 8 8-3 8-7 2-6-6V7z" fill="#0175C2" />
          <path d="M6 7l6-4 4 4H9L6 7z" fill="#29B6F6" />
          <path d="M6 15l4 6h7l3-2-14-4z" fill="#02569B" />
        </svg>
      );
    case "Flutter":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path d="M14.2 3L5 12.2l2.8 2.8L19.8 3h-5.6z" fill="#47C5FB" />
          <path d="M14.2 11.4L9.4 16.2l2.8 2.8 7.6-7.6h-5.6z" fill="#00B5F8" />
          <path d="M12.2 19l2 2h5.6l-4.8-4.8-2.8 2.8z" fill="#00569E" />
        </svg>
      );
    case "React.js":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 text-[#38BDF8]" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 text-slate-900 dark:text-white" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <path d="M9 16V8l7.5 9.5M15 8v4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path
            d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.2-4.6-2.2z"
            fill="#38BDF8"
          />
        </svg>
      );
    case "HTML5":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" fill="#E34F26" />
          <path d="M8 8h8l-.3 2.3H10.5l.2 2h4.8l-.5 4.2L12 17.5l-3-1-.2-2h2l.1 1 1.1.3 1.1-.3.2-1.5H8.5L8 8z" fill="#fff" />
        </svg>
      );
    case "CSS3":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" fill="#1572B6" />
          <path d="M8 8h8l-.3 2.3h-5.2l.2 2h4.8l-.5 4.2-3 1-3-1-.2-2h2l.1 1 1.1.3 1.1-.3.2-1.5H8.5L8 8z" fill="#fff" />
        </svg>
      );
    case "Ant Design":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path
            d="M12 3l8 8-8 8-8-8 8-8z"
            fill="none"
            stroke="#1677FF"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="11" r="2.2" fill="#F5222D" />
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <polygon points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3" fill="#539E43" />
          <text x="12" y="14.5" textAnchor="middle" fontSize="7" fontWeight="800" fill="#fff">
            JS
          </text>
        </svg>
      );
    case "Express.js":
      return (
        <span className="w-4 h-4 rounded-sm bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[9px] font-black flex items-center justify-center shrink-0">
          Ex
        </span>
      );
    case "FastAPI":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#009688" />
          <path d="M13 6l-5 7h4l-1 5 5-7h-4l1-5z" fill="#fff" />
        </svg>
      );
    case "Flask":
      return <Terminal className="w-4 h-4 shrink-0 text-slate-700 dark:text-slate-200" />;
    case "PostgreSQL":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <ellipse cx="12" cy="10" rx="6.5" ry="6" fill="#336791" />
          <path d="M9 14v5m6-5v4c0 1.5 2 1.5 2 0" stroke="#336791" strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="10" cy="9.5" r="0.9" fill="#fff" />
          <circle cx="14" cy="9.5" r="0.9" fill="#fff" />
        </svg>
      );
    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path
            d="M4 16c2.5-5 6-8 10-8 2.5 0 4.5 1.5 6 4-1.5.5-3 .5-4.5 0-2 2-4.5 3.5-8 4"
            fill="none"
            stroke="#00758F"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="16" cy="10" r="1" fill="#F29111" />
        </svg>
      );
    case "SQLite":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" fill="#0F80CC" />
          <path d="M8 9h8M8 12h6M8 15h4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path d="M12 2.5c3.2 4 4.8 7.6 4.8 11.2 0 2.9-1.8 5.2-4.8 6.8-3-1.6-4.8-3.9-4.8-6.8C7.2 10.1 8.8 6.5 12 2.5z" fill="#47A248" />
          <path d="M12 6v16" stroke="#A6D9A6" strokeWidth="1.2" />
        </svg>
      );
    case "Supabase":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path d="M13 3L5.5 13.5H12L11 21l7.5-10.5H12L13 3z" fill="#3ECF8E" />
        </svg>
      );
    case "Firebase Phone OTP Auth":
    case "Cloud Firestore":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path d="M5 18L7.5 4l4 6.5L15 7l4 11-7 3.5L5 18z" fill="#FFA000" />
          <path d="M5 18l6.5-7.5L19 18l-7 3.5L5 18z" fill="#FFCA28" />
        </svg>
      );
    case "LLM APIs (OpenAI, Gemini, Groq)":
      return <Sparkles className="w-4 h-4 shrink-0 text-[#f97316]" />;
    case "Google OR-Tools (CP-SAT)":
      return <Cpu className="w-4 h-4 shrink-0 text-[#f97316]" />;
    case "Git":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="8.5" r="1.4" fill="#fff" />
          <circle cx="12" cy="15.5" r="1.4" fill="#fff" />
          <circle cx="15.5" cy="12" r="1.4" fill="#fff" />
          <path d="M12 9.5v5m0-4l3 2" stroke="#fff" strokeWidth="1.4" />
        </svg>
      );
    case "GitHub":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 text-slate-900 dark:text-white" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.86.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.7.12 2.5.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
        </svg>
      );
    case "Docker":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <path d="M3 13h15.5c1.5 0 2.5-.8 2.8-2-.8-.5-1.8-.6-2.6-.2-.2-1-.9-1.8-1.8-2.3-.6.7-.9 1.6-.8 2.5H3v2z" fill="#2496ED" />
          <rect x="6" y="8" width="2.4" height="2.4" fill="#2496ED" />
          <rect x="9.2" y="8" width="2.4" height="2.4" fill="#2496ED" />
          <rect x="12.4" y="8" width="2.4" height="2.4" fill="#2496ED" />
          <rect x="9.2" y="5" width="2.4" height="2.4" fill="#2496ED" />
          <path d="M3 13.5c.3 3.4 3.2 5.5 7.5 5.5 4.8 0 8.5-2.4 9.5-6H3z" fill="#1D84D4" />
        </svg>
      );
    case "Nginx":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#009639" />
          <path d="M8.5 16V8l7 8V8" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Linux":
      return <Terminal className="w-4 h-4 shrink-0 text-amber-500" />;
    case "Vercel":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 text-slate-900 dark:text-white" fill="currentColor" aria-hidden="true">
          <polygon points="12,4 21,19 3,19" />
        </svg>
      );
    case "SQL":
    case "Relational Schema Design":
    case "SQL Queries & Database Triggers":
      return <Database className="w-4 h-4 shrink-0 text-[#f97316]" />;
    case "Data Structures & Algorithms":
      return <GitBranch className="w-4 h-4 shrink-0 text-[#f97316]" />;
    case "Reusable Component Architecture":
      return <Layers className="w-4 h-4 shrink-0 text-[#f97316]" />;
    case "Responsive UI":
    case "Responsive UI & API Integration":
      return <Smartphone className="w-4 h-4 shrink-0 text-[#f97316]" />;
    case "REST APIs (HTTP/JSON)":
      return <Network className="w-4 h-4 shrink-0 text-[#f97316]" />;
    case "Role-Based Access Control (RBAC)":
      return <ShieldCheck className="w-4 h-4 shrink-0 text-[#f97316]" />;
    case "Authentication":
      return <Lock className="w-4 h-4 shrink-0 text-[#f97316]" />;
    case "Prompt Engineering":
    case "AI-Assisted Coding Workflows":
      return <Workflow className="w-4 h-4 shrink-0 text-[#f97316]" />;
    case "Debugging & Testing":
      return <Wrench className="w-4 h-4 shrink-0 text-[#f97316]" />;
    default:
      return <Code2 className="w-4 h-4 shrink-0 text-[#f97316]" />;
  }
}

function getRadialNodePosition(index, total) {
  const angleOffset = total % 2 === 0 ? Math.PI / total : 0;
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / total + angleOffset;
  const stagger = total >= 7 && index % 2 === 1 ? 0.92 : 1;
  const rx = (total <= 5 ? 320 : 365) * stagger;
  const ry = (total <= 5 ? 205 : 225) * stagger;

  const x = 500 + rx * Math.cos(angle);
  const y = 320 + ry * Math.sin(angle);

  const rimRadius = 104;
  const startX = 500 + rimRadius * Math.cos(angle);
  const startY = 320 + rimRadius * Math.sin(angle);

  const midX = (startX + x) / 2;
  const midY = (startY + y) / 2;
  const bend = index % 2 === 0 ? 26 : -26;
  const ctrlX = midX + -Math.sin(angle) * bend;
  const ctrlY = midY + Math.cos(angle) * bend;

  const path = `M ${startX.toFixed(1)} ${startY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;

  return { x, y, path };
}

function WireframeGlobe({ activeCategory, burstKey }) {
  return (
    <div className="relative flex items-center justify-center w-full h-full">
      {/* Ambient #f97316 core glow */}
      <motion.div
        key={`glow-${burstKey}`}
        initial={{ scale: 0.88, opacity: 0.45 }}
        animate={{ scale: [0.95, 1.08, 1], opacity: [0.45, 0.75, 0.55] }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute inset-4 rounded-full bg-[#f97316]/25 dark:bg-[#f97316]/30 blur-2xl pointer-events-none"
      />

      {/* Wireframe SVG Sphere */}
      <motion.svg
        viewBox="0 0 220 220"
        className="w-full h-full drop-shadow-xl"
        animate={{ rotate: burstKey * 18 }}
        transition={{ type: "spring", stiffness: 90, damping: 16 }}
      >
        <defs>
          <radialGradient id="globeCoreGrad" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="rgba(249,115,22,0.28)" />
            <stop offset="55%" stopColor="rgba(148,163,184,0.08)" />
            <stop offset="100%" stopColor="rgba(15,23,42,0.02)" />
          </radialGradient>
        </defs>

        {/* Outer Shell */}
        <circle
          cx="110"
          cy="110"
          r="98"
          fill="url(#globeCoreGrad)"
          className="stroke-slate-300 dark:stroke-white/20"
          strokeWidth="1.5"
        />

        {/* Tilted Latitudes */}
        <ellipse
          cx="110"
          cy="110"
          rx="98"
          ry="34"
          fill="none"
          className="stroke-slate-300/70 dark:stroke-white/15"
          strokeWidth="1.1"
        />
        <ellipse
          cx="110"
          cy="76"
          rx="90"
          ry="20"
          fill="none"
          className="stroke-slate-300/60 dark:stroke-white/10"
          strokeWidth="1"
        />
        <ellipse
          cx="110"
          cy="144"
          rx="90"
          ry="20"
          fill="none"
          className="stroke-slate-300/60 dark:stroke-white/10"
          strokeWidth="1"
        />

        {/* Rotating Meridians */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
          style={{ originX: "110px", originY: "110px" }}
        >
          <ellipse
            cx="110"
            cy="110"
            rx="42"
            ry="98"
            fill="none"
            className="stroke-[#f97316]/45"
            strokeWidth="1.2"
          />
          <ellipse
            cx="110"
            cy="110"
            rx="72"
            ry="98"
            fill="none"
            className="stroke-slate-300/70 dark:stroke-white/15"
            strokeWidth="1.1"
          />
          <ellipse
            cx="110"
            cy="110"
            rx="98"
            ry="38"
            transform="rotate(-24 110 110)"
            fill="none"
            className="stroke-[#f97316]/30"
            strokeWidth="1.1"
            strokeDasharray="4 4"
          />
        </motion.g>
      </motion.svg>

      {/* Center Frosted Category Badge */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory.id}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.25 }}
          className="absolute px-3.5 py-2 rounded-2xl bg-white/80 dark:bg-[#0b0b0b]/85 backdrop-blur-xl border border-slate-900/10 dark:border-white/15 shadow-lg text-center pointer-events-none"
        >
          <p className="font-mono text-[9px] font-bold tracking-[0.22em] text-[#f97316] uppercase">
            {activeCategory.skills.length} Nodes
          </p>
          <p className="text-xs font-black tracking-tight text-slate-900 dark:text-white whitespace-nowrap mt-0.5">
            {activeCategory.shortLabel}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function SkillsGlobe() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const tabRefs = useRef([]);

  const activeCategory = SKILL_CATEGORIES[activeIndex];

  const selectCategory = (nextIndex) => {
    const clamped =
      (nextIndex + SKILL_CATEGORIES.length) % SKILL_CATEGORIES.length;
    setActiveIndex(clamped);
    setHoveredSkill(null);
    tabRefs.current[clamped]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  const handleTabListKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectCategory(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectCategory(activeIndex - 1);
    }
  };

  return (
    <section className="flex flex-col items-center border-t border-slate-200 dark:border-white/10 pt-20 md:pt-24">
      {/* Header Row */}
      <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-mono text-xs font-bold tracking-[0.25em] text-[#f97316] uppercase mb-2">
            Interactive Stack Matrix
          </p>
          <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-slate-900 dark:text-white">
            Skills &amp; Technologies
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-bold tracking-[0.18em] text-slate-500 dark:text-white/50 tabular-nums">
            0{activeIndex + 1} / 0{SKILL_CATEGORIES.length} · {activeCategory.skills.length}{" "}
            Technologies
          </span>
          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => selectCategory(activeIndex - 1)}
              aria-label="Previous skill category"
              className="w-9 h-9 rounded-full bg-white/80 dark:bg-white/[0.06] border border-slate-200 dark:border-white/15 flex items-center justify-center text-slate-700 dark:text-white hover:border-[#f97316] hover:text-[#f97316] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => selectCategory(activeIndex + 1)}
              aria-label="Next skill category"
              className="w-9 h-9 rounded-full bg-white/80 dark:bg-white/[0.06] border border-slate-200 dark:border-white/15 flex items-center justify-center text-slate-700 dark:text-white hover:border-[#f97316] hover:text-[#f97316] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Category Slider */}
      <div
        role="tablist"
        aria-label="Skill categories"
        onKeyDown={handleTabListKeyDown}
        className="w-full flex items-center gap-2 overflow-x-auto pb-2 mb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {SKILL_CATEGORIES.map((category, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={category.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => selectCategory(idx)}
              className={`relative shrink-0 px-4 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer border ${
                isActive
                  ? "text-white border-transparent"
                  : "text-slate-600 dark:text-white/65 border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] hover:border-[#f97316]/50"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeSkillCategory"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-[#f97316] shadow-md shadow-orange-500/25"
                />
              )}
              <span className="relative z-10">{category.title}</span>
            </button>
          );
        })}
      </div>

      {/* Desktop (>= 768px): Central Globe + Radiating Curved SVG Strings + Glass Nodes */}
      <div className="hidden md:block relative w-full max-w-[1000px] mx-auto aspect-[1000/640] rounded-[2rem] border border-slate-200/80 dark:border-white/10 bg-white/50 dark:bg-white/[0.02] backdrop-blur-xl overflow-hidden shadow-xl shadow-slate-200/40 dark:shadow-none">
        {/* Subtle Dot Grid */}
        <div
          className="absolute inset-0 opacity-[0.35] dark:opacity-[0.14] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(148,163,184,0.45) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Radiating SVG Strings */}
        <svg
          viewBox="0 0 1000 640"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <AnimatePresence mode="wait">
            <motion.g key={activeCategory.id}>
              {activeCategory.skills.map((skill, idx) => {
                const { path } = getRadialNodePosition(idx, activeCategory.skills.length);
                const isHighlighted = hoveredSkill === skill;
                return (
                  <g key={skill}>
                    <motion.path
                      d={path}
                      fill="none"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: isHighlighted ? 1 : 0.7 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.04, ease: "easeOut" }}
                      stroke={isHighlighted ? "#f97316" : "rgba(148,163,184,0.45)"}
                      strokeWidth={isHighlighted ? 2.4 : 1.35}
                      strokeLinecap="round"
                    />
                    <circle r={isHighlighted ? 4 : 2.8} fill="#f97316" opacity={isHighlighted ? 1 : 0.85}>
                      <animateMotion
                        dur={isHighlighted ? "1.6s" : "2.8s"}
                        begin={`${idx * 0.18}s`}
                        repeatCount="indefinite"
                        path={path}
                      />
                    </circle>
                  </g>
                );
              })}
            </motion.g>
          </AnimatePresence>
        </svg>

        {/* Central Wireframe Globe */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] lg:w-[210px] aspect-square z-10">
          <WireframeGlobe activeCategory={activeCategory} burstKey={activeIndex} />
        </div>

        {/* Technology Nodes Around Globe */}
        <AnimatePresence mode="wait">
          <motion.div key={activeCategory.id} className="absolute inset-0 z-20 pointer-events-none">
            {activeCategory.skills.map((skill, idx) => {
              const { x, y } = getRadialNodePosition(idx, activeCategory.skills.length);
              const isHighlighted = hoveredSkill === skill;
              return (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.82 }}
                  animate={{ opacity: 1, scale: isHighlighted ? 1.06 : 1 }}
                  exit={{ opacity: 0, scale: 0.88 }}
                  transition={{ duration: 0.3, delay: 0.12 + idx * 0.035 }}
                  style={{
                    left: `${(x / 1000) * 100}%`,
                    top: `${(y / 640) * 100}%`,
                  }}
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
                >
                  <div
                    className={`flex items-center gap-2.5 px-3.5 py-2 rounded-2xl backdrop-blur-xl border transition-all duration-200 max-w-[215px] shadow-lg ${
                      isHighlighted
                        ? "bg-white dark:bg-[#141414] border-[#f97316] shadow-orange-500/20"
                        : "bg-white/85 dark:bg-white/[0.06] border-slate-900/10 dark:border-white/15 shadow-slate-900/5 dark:shadow-black/40"
                    }`}
                  >
                    <SkillLogo name={skill} />
                    <span className="text-xs font-bold text-slate-800 dark:text-white leading-tight">
                      {skill}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mobile (< 768px): Centered Compact Globe + Fanning Connector + 2-Col Pills */}
      <div className="md:hidden w-full rounded-3xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] backdrop-blur-xl p-5 flex flex-col items-center">
        <div className="w-36 h-36">
          <WireframeGlobe activeCategory={activeCategory} burstKey={activeIndex} />
        </div>

        {/* Short Fanning SVG Connector */}
        <svg viewBox="0 0 280 36" className="w-64 h-8 -mt-1 pointer-events-none" aria-hidden="true">
          <path d="M140 0 Q140 18 55 34" fill="none" stroke="rgba(249,115,22,0.55)" strokeWidth="1.4" />
          <path d="M140 0 L140 34" fill="none" stroke="rgba(249,115,22,0.75)" strokeWidth="1.4" />
          <path d="M140 0 Q140 18 225 34" fill="none" stroke="rgba(249,115,22,0.55)" strokeWidth="1.4" />
        </svg>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-2 gap-2.5 w-full mt-1"
          >
            {activeCategory.skills.map((skill) => (
              <div
                key={skill}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/85 dark:bg-white/[0.05] border border-slate-200 dark:border-white/10 shadow-sm"
              >
                <SkillLogo name={skill} />
                <span className="text-[11px] font-bold text-slate-800 dark:text-white leading-snug">
                  {skill}
                </span>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
