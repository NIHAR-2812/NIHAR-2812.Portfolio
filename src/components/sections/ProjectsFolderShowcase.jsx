"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Smartphone } from "lucide-react";

const ALL_PROJECTS = [
  {
    id: "vanantara",
    title: "Vanantara",
    category: "Personal",
    description:
      "Eco-tourism digital governance platform enforcing carrying-capacity limits with Haversine geospatial tourist redistribution across sensitive zones.",
    techStack: ["Next.js", "FastAPI", "PostgreSQL"],
    image: "/project-images/vanantara.png",
    github: "https://github.com/NIHAR2812/vanantara",
    live: "https://cultural-tourism-gamma.vercel.app",
  },
  {
    id: "smart-roster",
    title: "Smart Roster",
    category: "Personal",
    description:
      "Automated workforce scheduling engine powered by Google OR-Tools CP-SAT to optimize shift assignments and constraints across ~34 employees.",
    techStack: ["React", "TypeScript", "Ant Design", "FastAPI", "OR-Tools", "SQLite"],
    image: "/project-images/smart-roster.png",
    github: "https://github.com/NIHAR-2812/datastraw-smart-roster",
    live: "https://datastraw-smart-roster-one.vercel.app",
  },
  {
    id: "intellmeet",
    title: "IntellMeet",
    category: "Personal",
    description:
      "AI-powered enterprise video conferencing and collaboration suite with WebRTC rooms, Groq Llama 3 meeting summaries, action-item extraction, Kanban boards, and docs.",
    techStack: ["React.js", "Node.js", "WebRTC", "Socket.io", "MongoDB", "Llama 3"],
    image: "/project-images/intellmeet.png",
    github: "https://github.com/NIHAR2812/intellmeet",
    live: null,
  },
  {
    id: "mandi-mitra",
    title: "Mandi Mitra",
    category: "Personal",
    deviceFrame: "mobile",
    platform: "Mobile App",
    description:
      "Cross-platform Flutter mobile app backed by Python FastAPI for 7-day onion price forecasting and APMC market intelligence, with Firebase Phone OTP auth, Cloud Firestore syncing, and Supabase market data.",
    techStack: [
      "Flutter",
      "Dart",
      "Python",
      "FastAPI",
      "Firebase Auth",
      "Cloud Firestore",
      "Supabase",
    ],
    image: "/project-images/mandi-mitra.jpeg",
    github: "https://github.com/Sai98-git/Mandi_Mitra2",
    live: "https://drive.google.com/file/d/1o7R-ivVya0eg0CbuLiVIclj8NKcqMrbo/view?usp=drive_link",
    liveLabel: "Download APK",
  },
  {
    id: "lexify-ai",
    title: "Lexify AI",
    category: "Personal",
    description:
      "LegalTech ML platform that parses residential leave and license agreements to automatically flag risky clauses and contract anomalies.",
    techStack: ["Python", "FastAPI", "Streamlit", "Machine Learning"],
    image: "/project-images/lexify-ai.png",
    github: "https://github.com/devesh1308/jargon-transaltors",
    live: null,
  },
  {
    id: "skyhigh-airways",
    title: "Skyhigh Airways",
    category: "Personal",
    description:
      "Full-stack flight booking and airline management system featuring real-time seat availability, dynamic pricing, and sub-second route search.",
    techStack: ["React.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
    image: "/project-images/skyhigh-airways.png",
    github: "https://github.com/NIHAR-2812/skyhigh-airways",
    live: null,
  },
  {
    id: "zorlytics-dashboard",
    title: "Zorlytics Dashboard",
    category: "Personal",
    description:
      "High-performance financial analytics dashboard built on a responsive Bento layout with real-time charting and custom business reporting.",
    techStack: ["React.js", "TypeScript", "Chart.js", "Material UI"],
    image: "/project-images/zorlytics-dashboard.png",
    github: "https://github.com/NIHAR-2812/zorlytics-financial-dashboard",
    live: "https://zorlytics-financial-dashboard.vercel.app/",
  },
  {
    id: "technix-timesheet",
    title: "Technix Timesheet",
    category: "Client",
    description:
      "Enterprise work-log and timesheet system for Technix ACS Pvt Ltd eliminating manual entry with RBAC permissions and automated Excel reporting.",
    techStack: ["React.js", "Node.js", "Express.js", "ExcelJS", "SQL"],
    image: "/project-images/technix-timesheet.png",
    github: null,
    live: "https://technix-timesheetapp.netlify.app/login",
  },
  {
    id: "seattle-desi-tv",
    title: "Seattle Desi TV",
    category: "Client",
    description:
      "High-concurrency community media streaming platform with a custom video CMS and engagement analytics that cut media load times by 40%.",
    techStack: ["Next.js", "Node.js", "AWS S3", "Tailwind CSS", "WebSockets"],
    image: "/project-images/seattle-desi-tv.png",
    github: "https://github.com/NIHAR-2812/seattle-desi-tv",
    live: "https://seattle-desi-tv-psi.vercel.app/",
  },
];

const FILTERS = ["All", "Personal", "Client"];

function GitHubIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function DossierCardContent({ project, displayIndex, interactive }) {
  const indexLabel = String(displayIndex + 1).padStart(2, "0");
  const isMobileApp = project.deviceFrame === "mobile";
  const primaryLabel = project.liveLabel ?? "Live Demo";

  if (isMobileApp) {
    return (
      <div className="relative w-full h-full rounded-2xl md:rounded-3xl bg-white/95 dark:bg-[#111113] border border-slate-900/12 dark:border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_20px_50px_-15px_rgba(15,23,42,0.22)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_24px_60px_-15px_rgba(0,0,0,0.75)] overflow-hidden">
        {/* Desktop (>= 768px): Sleek Portrait Smartphone Mockup + Details */}
        <div className="hidden md:grid md:grid-cols-12 h-full">
          {/* Media Zone */}
          <div className="md:col-span-5 p-4 pr-2 flex items-stretch">
            <div className="relative w-full h-full rounded-2xl border border-slate-900/10 dark:border-white/10 bg-gradient-to-br from-slate-100 via-slate-50 to-orange-500/10 dark:from-[#16161a] dark:via-[#101014] dark:to-[#f97316]/12 flex items-center justify-center overflow-hidden p-3">
              {/* Subtle Dot Grid */}
              <div
                className="absolute inset-0 opacity-45 dark:opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(rgba(148,163,184,0.45) 1px, transparent 1px)",
                  backgroundSize: "16px 16px",
                }}
              />
              {/* Soft Ambient Glow Behind Phone */}
              <div className="absolute w-36 h-36 rounded-full bg-[#f97316]/20 blur-2xl pointer-events-none" />

              {/* Portrait Smartphone Frame */}
              <div className="relative h-[90%] max-h-[265px] aspect-[9/19.5] shrink-0">
                {/* Side Hardware Button Ticks */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-12 w-[2px] h-5 rounded-l bg-zinc-700 dark:bg-zinc-600"
                />
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-20 w-[2px] h-7 rounded-l bg-zinc-700 dark:bg-zinc-600"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-[5px] top-16 w-[2px] h-9 rounded-r bg-zinc-700 dark:bg-zinc-600"
                />

                <div className="relative w-full h-full rounded-[24px] border-[4px] border-zinc-800 dark:border-zinc-700 bg-black shadow-[0_18px_38px_-10px_rgba(0,0,0,0.55)] overflow-hidden">
                  {/* Dynamic Island Speaker Pill */}
                  <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 h-2.5 rounded-full bg-zinc-900 border border-white/10 z-20 pointer-events-none" />

                  <img
                    src={project.image}
                    alt={`${project.title} mobile app screenshot`}
                    className="h-full w-full object-cover object-top"
                  />

                  {/* Bottom Gesture Indicator Bar */}
                  <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-10 h-1 rounded-full bg-white/45 z-20 pointer-events-none" />
                </div>
              </div>

              {/* Subtle Caption Pill */}
              <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-full bg-white/85 dark:bg-black/55 border border-slate-900/10 dark:border-white/15 font-mono text-[8px] font-bold tracking-[0.16em] uppercase text-slate-600 dark:text-white/70">
                APK · ANDROID
              </span>
            </div>
          </div>

          {/* Details Zone */}
          <div className="md:col-span-7 p-5 flex flex-col justify-between min-h-0">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-mono text-xs font-black tracking-[0.2em] text-[#f97316]">
                  {indexLabel}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#f97316]/10 border border-[#f97316]/30 text-[10px] font-bold tracking-[0.14em] uppercase text-[#f97316]">
                    <Smartphone className="w-3 h-3" />
                    Mobile App
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-[0.16em] uppercase border bg-slate-900/5 dark:bg-white/[0.06] text-slate-600 dark:text-white/75 border-slate-900/10 dark:border-white/10">
                    {project.category}
                  </span>
                </div>
              </div>

              <h3 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white leading-tight mb-1.5">
                {project.title}
              </h3>

              <p className="text-[13px] leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
                {project.description}
              </p>
            </div>

            <div className="mt-3 pt-2.5 border-t border-slate-900/10 dark:border-white/10">
              <div className="flex flex-wrap gap-1.5 mb-2.5">
                {(project.techStack ?? []).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 text-[10px] font-semibold text-slate-700 dark:text-white/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {(project.live || project.github) && (
                <div className="flex flex-wrap items-center gap-2">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={interactive ? 0 : -1}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f97316] text-white text-[11px] font-bold tracking-wider uppercase hover:bg-[#ea580c] transition-colors shadow-md shadow-orange-500/25"
                    >
                      <Smartphone className="w-3.5 h-3.5" />
                      {primaryLabel}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={interactive ? 0 : -1}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/5 dark:bg-white/[0.06] border border-slate-900/15 dark:border-white/15 text-[11px] font-bold tracking-wider uppercase text-slate-800 dark:text-white hover:border-[#f97316] hover:text-[#f97316] transition-colors"
                    >
                      <GitHubIcon />
                      GitHub
                      <ArrowUpRight className="w-3 h-3 opacity-70" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile (< 768px): Compact Side-by-Side Row Inside 100svh Card */}
        <div className="flex md:hidden h-full p-3.5 gap-3 items-stretch">
          {/* Left: Mini Portrait Phone Frame */}
          <div className="w-[92px] sm:w-[104px] shrink-0 flex items-center justify-center rounded-xl border border-slate-900/10 dark:border-white/10 bg-gradient-to-br from-slate-100 to-orange-500/10 dark:from-[#16161a] dark:to-[#f97316]/12 p-1.5">
            <div className="relative h-full max-h-[210px] w-full aspect-[9/19.5] rounded-[16px] border-[3px] border-zinc-800 dark:border-zinc-700 bg-black shadow-lg overflow-hidden">
              <div className="absolute top-1 left-1/2 -translate-x-1/2 w-7 h-1.5 rounded-full bg-zinc-900 border border-white/10 z-20" />
              <img
                src={project.image}
                alt={`${project.title} mobile app screenshot`}
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-7 h-0.5 rounded-full bg-white/45 z-20" />
            </div>
          </div>

          {/* Right: Compact Details & Actions */}
          <div className="flex-1 min-w-0 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-1.5 mb-1">
                <span className="font-mono text-[11px] font-black tracking-[0.18em] text-[#f97316]">
                  {indexLabel}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#f97316]/10 border border-[#f97316]/30 text-[9px] font-bold tracking-[0.12em] uppercase text-[#f97316]">
                  <Smartphone className="w-2.5 h-2.5" />
                  Android
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-black tracking-tight text-slate-900 dark:text-white leading-tight mb-1 truncate">
                {project.title}
              </h3>

              <p className="text-[11px] leading-snug text-slate-600 dark:text-slate-300 line-clamp-2">
                {project.description}
              </p>
            </div>

            <div className="pt-2 border-t border-slate-900/10 dark:border-white/10">
              <div className="flex flex-wrap gap-1 mb-2">
                {(project.techStack ?? []).slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 text-[9px] font-semibold text-slate-700 dark:text-white/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {(project.live || project.github) && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={interactive ? 0 : -1}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#f97316] text-white text-[10px] font-bold tracking-wider uppercase hover:bg-[#ea580c] transition-colors shadow-sm shadow-orange-500/25"
                    >
                      {primaryLabel}
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={interactive ? 0 : -1}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900/5 dark:bg-white/[0.06] border border-slate-900/15 dark:border-white/15 text-[10px] font-bold tracking-wider uppercase text-slate-800 dark:text-white"
                    >
                      <GitHubIcon />
                      GitHub
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full rounded-2xl md:rounded-3xl bg-white/95 dark:bg-[#111113] border border-slate-900/12 dark:border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_20px_50px_-15px_rgba(15,23,42,0.22)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_24px_60px_-15px_rgba(0,0,0,0.75)] overflow-hidden grid grid-cols-1 md:grid-cols-12">
      {/* Media Zone */}
      <div className="md:col-span-6 p-3 pb-0 md:p-4 md:pr-2 flex items-stretch">
        <div className="group/img relative w-full h-28 md:h-full rounded-xl md:rounded-2xl overflow-hidden border border-slate-900/10 dark:border-white/10 bg-slate-100 dark:bg-[#09090b]">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.03]"
          />
        </div>
      </div>

      {/* Details Zone */}
      <div className="md:col-span-6 p-3.5 md:p-5 flex flex-col justify-between min-h-0">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5 md:mb-2">
            <span className="font-mono text-xs font-black tracking-[0.2em] text-[#f97316]">
              {indexLabel}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-[0.16em] uppercase border ${
                project.category === "Client"
                  ? "bg-[#f97316]/10 text-[#f97316] border-[#f97316]/30"
                  : "bg-slate-900/5 dark:bg-white/[0.06] text-slate-600 dark:text-white/75 border-slate-900/10 dark:border-white/10"
              }`}
            >
              {project.category}
            </span>
          </div>

          <h3 className="text-lg md:text-2xl font-black tracking-tight text-slate-900 dark:text-white leading-tight mb-1 md:mb-1.5">
            {project.title}
          </h3>

          <p className="text-xs md:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-2 md:line-clamp-3">
            {project.description}
          </p>
        </div>

        <div className="mt-2.5 md:mt-3 pt-2.5 border-t border-slate-900/10 dark:border-white/10">
          {/* Tech Stack Chips */}
          <div className="flex flex-wrap gap-1 md:gap-1.5 mb-2.5">
            {(project.techStack ?? []).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 text-[10px] md:text-[11px] font-semibold text-slate-700 dark:text-white/80"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Links (Only Rendered When Real URLs Exist) */}
          {(project.live || project.github) && (
            <div className="flex flex-wrap items-center gap-2">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={interactive ? 0 : -1}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#f97316] text-white text-[11px] font-bold tracking-wider uppercase hover:bg-[#ea580c] transition-colors shadow-md shadow-orange-500/25"
                >
                  Live Demo
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={interactive ? 0 : -1}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/5 dark:bg-white/[0.06] border border-slate-900/15 dark:border-white/15 text-[11px] font-bold tracking-wider uppercase text-slate-800 dark:text-white hover:border-[#f97316] hover:text-[#f97316] transition-colors"
                >
                  <GitHubIcon />
                  GitHub
                  <ArrowUpRight className="w-3 h-3 opacity-70" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FolderDossierCard({
  project,
  index,
  total,
  smoothProgress,
  isInteractive,
  tuckY,
  tuckScale,
}) {
  const segSize = 1 / total;
  const segStart = index * segSize;
  const segEnd = (index + 1) * segSize;

  const t0 = segStart;
  const t1 = segStart + 0.08 * segSize;
  const t2 = segStart + 0.24 * segSize;
  const t3 = segStart + 0.72 * segSize;
  const t4 = segStart + 0.9 * segSize;
  const t5 = segStart + 0.96 * segSize;
  const t6 = segEnd;

  const tiltIn = index % 2 === 0 ? -3 : 3;
  const tiltOut = index % 2 === 0 ? 2.5 : -2.5;

  const y = useTransform(
    smoothProgress,
    [t0, t1, t2, t3, t4, t5, t6],
    [tuckY, tuckY * 0.65, 0, 0, tuckY * 0.6, tuckY, tuckY]
  );
  const scale = useTransform(
    smoothProgress,
    [t0, t1, t2, t3, t4, t5, t6],
    [tuckScale, tuckScale + (1 - tuckScale) * 0.3, 1, 1, tuckScale + (1 - tuckScale) * 0.3, tuckScale, tuckScale]
  );
  const rotate = useTransform(
    smoothProgress,
    [t0, t1, t2, t3, t4, t5, t6],
    [tiltIn, tiltIn * 0.6, 0, 0, tiltOut * 0.6, tiltOut, tiltOut]
  );
  const opacity = useTransform(
    smoothProgress,
    [t0, t1, t2, t3, t4, t5, t6],
    [0, 1, 1, 1, 1, 0, 0]
  );

  return (
    <motion.div
      style={{
        y,
        scale,
        rotate,
        opacity,
        pointerEvents: isInteractive ? "auto" : "none",
        transformOrigin: "bottom center",
      }}
      aria-hidden={!isInteractive}
      className="absolute inset-x-0 mx-auto w-full max-w-3xl lg:max-w-4xl bottom-[138px] md:bottom-[clamp(148px,22vh,202px)] h-[clamp(230px,38svh,295px)] md:h-[clamp(230px,40vh,330px)] will-change-transform"
    >
      <DossierCardContent
        project={project}
        displayIndex={index}
        interactive={isInteractive}
      />
    </motion.div>
  );
}

function buildFlapKeyframes(total) {
  const inputs = [];
  const outputs = [];
  const segSize = 1 / total;

  for (let i = 0; i < total; i += 1) {
    const start = i * segSize;
    const pop = start + 0.24 * segSize;
    const holdEnd = start + 0.72 * segSize;
    const tuckEnd = start + 0.96 * segSize;

    if (i === 0) {
      inputs.push(start);
      outputs.push(-8);
    } else {
      inputs.push(start + 0.0001);
      outputs.push(-8);
    }

    inputs.push(pop, holdEnd, tuckEnd);
    outputs.push(-22, -22, -8);

    if (i === total - 1) {
      inputs.push(1);
      outputs.push(-8);
    }
  }

  return { inputs, outputs };
}

function ProjectsHeaderBar({ buildCountLabel, filter, onFilterChange }) {
  return (
    <div className="w-full max-w-5xl mx-auto shrink-0 pb-2.5 md:pb-3 border-b border-slate-200 dark:border-white/10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 md:gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <span className="font-mono text-[10px] md:text-xs font-bold tracking-[0.22em] text-[#f97316] uppercase">
              Selected Works
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#f97316]/10 border border-[#f97316]/25 font-mono text-[9px] md:text-[10px] font-bold tracking-[0.16em] uppercase text-[#f97316]">
              {buildCountLabel}
            </span>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-none">
              Projects
            </h1>
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400">
              Scroll to unpack each build from the archive.
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-white/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 w-max shrink-0"
        >
          {FILTERS.map((item) => {
            const isSelected = filter === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => onFilterChange(item)}
                aria-pressed={isSelected}
                className={`relative px-3.5 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-[#f97316] text-white shadow-sm shadow-orange-500/25"
                    : "text-slate-600 dark:text-white/65 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function ScrollFolderStage({
  activeProjects,
  filter,
  buildCountLabel,
  onFilterChange,
  onJumpToProject,
  trackRef,
}) {
  const total = activeProjects.length;
  const folderRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [interactiveIndex, setInteractiveIndex] = useState(null);
  const [folderMetrics, setFolderMetrics] = useState({
    tuckY: 175,
    tuckScale: 0.21,
  });

  useEffect(() => {
    const updateFolderMetrics = () => {
      const el = folderRef.current;
      if (!el || typeof window === "undefined") return;
      const folderHeight = el.offsetHeight;
      const isMobile = window.innerWidth < 768;
      if (folderHeight > 0) {
        setFolderMetrics({
          tuckY: folderHeight + 10,
          tuckScale: isMobile ? 0.29 : 0.21,
        });
      }
    };

    const rafId = requestAnimationFrame(updateFolderMetrics);
    const ro = new ResizeObserver(updateFolderMetrics);
    if (folderRef.current) ro.observe(folderRef.current);
    window.addEventListener("resize", updateFolderMetrics);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", updateFolderMetrics);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 190,
    damping: 28,
    mass: 0.35,
  });

  const flapKeyframes = useMemo(() => buildFlapKeyframes(total), [total]);
  const flapRotateX = useTransform(
    smoothProgress,
    flapKeyframes.inputs,
    flapKeyframes.outputs
  );

  const updateReadout = (latest) => {
    const clamped = Math.min(0.99999, Math.max(0, latest));
    const idx = Math.min(total - 1, Math.floor(clamped * total));
    const segSize = 1 / total;
    const localP = (clamped - idx * segSize) / segSize;
    const nextInteractive = localP >= 0.18 && localP <= 0.8 ? idx : null;

    setActiveIndex((prev) => (prev === idx ? prev : idx));
    setInteractiveIndex((prev) =>
      prev === nextInteractive ? prev : nextInteractive
    );
  };

  useMotionValueEvent(smoothProgress, "change", updateReadout);

  const activeProject = activeProjects[activeIndex] ?? activeProjects[0];
  const counterLabel = `${String(activeIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  return (
    <div
      ref={trackRef}
      style={{ height: `calc(${total * 105}vh + 35vh)` }}
      className="relative w-full"
    >
      <div className="sticky top-0 h-[100svh] w-full flex flex-col justify-between pt-[76px] md:pt-20 pb-3 md:pb-4 px-4 md:px-8">
        {/* Compact Header & Filter Strip Inside Sticky Viewport */}
        <ProjectsHeaderBar
          buildCountLabel={buildCountLabel}
          filter={filter}
          onFilterChange={onFilterChange}
        />

        {/* Flexible Middle Stage + Compact 4:3 Folder */}
        <div
          className="relative flex-1 min-h-0 w-full max-w-4xl mx-auto flex flex-col justify-end items-center"
          style={{ perspective: "1600px" }}
        >
          {/* LAYER 2: FULL-WIDTH POCKET-PLUS-SKY CLIPPING CONTAINER (z-20) */}
          <div className="absolute inset-x-0 top-1 bottom-[12px] z-20 overflow-hidden pointer-events-none">
            {activeProjects.map((project, index) => {
              if (Math.abs(index - activeIndex) > 1) return null;
              return (
                <FolderDossierCard
                  key={`${filter}-${project.id}`}
                  project={project}
                  index={index}
                  total={total}
                  smoothProgress={smoothProgress}
                  isInteractive={interactiveIndex === index}
                  tuckY={folderMetrics.tuckY}
                  tuckScale={folderMetrics.tuckScale}
                />
              );
            })}
          </div>

          {/* COMPACT 4:3 ORANGE DESKTOP FOLDER ICON (centered horizontally at bottom) */}
          <div
            ref={folderRef}
            className="relative w-[175px] h-[134px] md:w-[clamp(185px,27vh,250px)] md:h-[clamp(140px,21vh,195px)] mx-auto shrink-0"
          >
              {/* Grounded Shadow (Light Mode) & Warm Orange Under-Glow (Dark Mode) */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 -bottom-2.5 h-7 rounded-full bg-slate-900/20 dark:bg-[#f97316]/25 blur-xl pointer-events-none z-0"
              />

              {/* LAYER 1: UNIFIED CURVED 4:3 ORANGE BACK PLATE (z-10) */}
              <div className="absolute inset-0 z-10 pointer-events-none">
                <svg
                  viewBox="0 0 260 200"
                  preserveAspectRatio="none"
                  className="w-full h-full drop-shadow-md"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="folderBackGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#EA580C" />
                      <stop offset="52%" stopColor="#C2410C" />
                      <stop offset="100%" stopColor="#9A3412" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,18 Q0,0 18,0 L92,0 C108,0 114,30 132,30 L242,30 Q260,30 260,48 L260,178 Q260,200 238,200 L22,200 Q0,200 0,178 Z"
                    fill="url(#folderBackGrad)"
                    stroke="rgba(255, 237, 213, 0.35)"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>

              {/* PEEKING STACKED CREAM PAPER SHEETS (z-[15]: behind cards & front flap) */}
              <div
                className="absolute inset-0 z-[15] pointer-events-none flex justify-center"
                aria-hidden="true"
              >
                <div className="absolute w-[80%] bottom-[71%] h-[18%] rounded-t-lg bg-[#EFECE6] border border-[#D8D1C4] shadow-sm -rotate-[1.6deg]" />
                <div className="absolute w-[84%] bottom-[69%] h-[17%] rounded-t-lg bg-[#F5F1E9] border border-[#DFD8CC] shadow-sm rotate-[1.4deg]" />
                <div className="absolute w-[86%] bottom-[67%] h-[16%] rounded-t-lg bg-[#FAF8F4] border border-[#E6E0D5] shadow-sm -rotate-[0.4deg]" />
              </div>

              {/* LAYER 3: TACTILE 3D GLOSSY/BEVELED ORANGE FRONT FLAP (z-30, lower ~76%) */}
              <motion.div
                style={{
                  rotateX: flapRotateX,
                  transformOrigin: "bottom center",
                  transformStyle: "preserve-3d",
                }}
                className="absolute inset-x-0 bottom-0 h-[76%] z-30 rounded-t-[16px] rounded-b-[22px] bg-gradient-to-b from-[#FFA152] via-[#F97316] to-[#D94E0A] border border-[#FED7AA]/40 dark:border-[#FDBA74]/30 shadow-[inset_0_2px_0_rgba(255,245,235,0.55),inset_0_-8px_20px_rgba(124,45,18,0.28),0_18px_36px_-12px_rgba(15,23,42,0.3)] dark:shadow-[inset_0_2px_0_rgba(255,245,235,0.48),inset_0_-8px_20px_rgba(124,45,18,0.38),0_22px_45px_-12px_rgba(0,0,0,0.85)] overflow-hidden pointer-events-none"
              >
                {/* Subtle Diagonal Specular Gloss Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-white/[0.04] to-transparent pointer-events-none" />

                <div className="relative h-full p-3 md:p-4 flex flex-col justify-between">
                  <div className="h-1" />

                  {/* Centered Subtle Embossed </> Mark */}
                  <div className="flex items-center justify-center">
                    <span className="font-mono text-3xl md:text-4xl font-black tracking-tighter text-[#431407]/22 [text-shadow:0_1px_0_rgba(255,237,213,0.28)] select-none">
                      &lt;/&gt;
                    </span>
                  </div>

                  {/* Minimal Footer Row: Counter + Slim Progress Bar */}
                  <div className="flex items-center gap-2.5">
                    <span className="shrink-0 font-mono text-[10px] font-bold tracking-[0.14em] text-white/90 [text-shadow:0_1px_1px_rgba(124,45,18,0.4)] tabular-nums">
                      {counterLabel}
                    </span>
                    <div className="flex-1 h-1.5 rounded-full bg-black/25 shadow-[inset_0_1px_2px_rgba(67,20,7,0.45)] overflow-hidden">
                      <motion.div
                        style={{ scaleX: smoothProgress, transformOrigin: "left" }}
                        className="h-full w-full bg-white rounded-full shadow-[0_0_6px_rgba(255,255,255,0.6)]"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Quick Controls Bar Beneath Folder */}
        <div className="w-full max-w-4xl mx-auto mt-2.5 shrink-0 flex flex-wrap items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onJumpToProject(activeIndex - 1, total)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.06] border border-slate-900/10 dark:border-white/15 text-xs font-bold text-slate-800 dark:text-white disabled:opacity-35 hover:border-[#f97316] hover:text-[#f97316] transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Prev
            </button>
            <button
              type="button"
              onClick={() => onJumpToProject(activeIndex + 1, total)}
              disabled={activeIndex === total - 1}
              aria-label="Next project"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.06] border border-slate-900/10 dark:border-white/15 text-xs font-bold text-slate-800 dark:text-white disabled:opacity-35 hover:border-[#f97316] hover:text-[#f97316] transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              Next
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Index Dots */}
          <div className="flex items-center gap-1.5 overflow-x-auto max-w-full py-1">
            {activeProjects.map((project, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onJumpToProject(idx, total)}
                  aria-label={`Jump to ${project.title}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isCurrent
                      ? "w-6 bg-[#f97316]"
                      : "w-2 bg-slate-300 dark:bg-white/25 hover:bg-slate-400 dark:hover:bg-white/45"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-xs font-bold text-slate-700 dark:text-white/80 truncate max-w-[160px]">
              {activeProject?.title}
            </span>
            <span className="font-mono text-xs font-bold tracking-[0.18em] text-slate-500 dark:text-white/50 tabular-nums">
              {counterLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsFolderShowcase() {
  const [filter, setFilter] = useState("All");
  const [reducedIndex, setReducedIndex] = useState(0);
  const trackRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const activeProjects = useMemo(() => {
    if (filter === "All") return ALL_PROJECTS;
    return ALL_PROJECTS.filter((project) => project.category === filter);
  }, [filter]);

  const handleFilterChange = (nextFilter) => {
    setFilter(nextFilter);
    setReducedIndex(0);
    if (typeof window !== "undefined" && trackRef.current) {
      const top =
        trackRef.current.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const handleJumpToProject = (targetIndex, total) => {
    const clamped = Math.min(total - 1, Math.max(0, targetIndex));
    if (prefersReducedMotion) {
      setReducedIndex(clamped);
      return;
    }
    if (typeof window === "undefined" || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const scrollable = Math.max(
      1,
      trackRef.current.offsetHeight - window.innerHeight
    );
    const segSize = 1 / total;
    const holdMidpoint = clamped * segSize + 0.48 * segSize;
    window.scrollTo({
      top: trackTop + holdMidpoint * scrollable,
      behavior: "smooth",
    });
  };

  const buildCountLabel = `${String(activeProjects.length).padStart(2, "0")} ${
    activeProjects.length === 1 ? "Build" : "Builds"
  }`;

  return (
    <section className="w-full">
      {/* Reduced Motion Static Fallback OR Interactive Scroll-Driven Folder */}
      {prefersReducedMotion ? (
        <div className="max-w-5xl mx-auto pt-[76px] md:pt-20 pb-16 px-4 md:px-8 flex flex-col gap-6">
          <ProjectsHeaderBar
            buildCountLabel={buildCountLabel}
            filter={filter}
            onFilterChange={handleFilterChange}
          />
          <div className="h-[440px] md:h-[380px]">
            <DossierCardContent
              project={activeProjects[reducedIndex] ?? activeProjects[0]}
              displayIndex={reducedIndex}
              interactive
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  handleJumpToProject(reducedIndex - 1, activeProjects.length)
                }
                disabled={reducedIndex === 0}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-white/80 dark:bg-white/[0.06] border border-slate-200 dark:border-white/15 text-xs font-bold disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Prev
              </button>
              <button
                type="button"
                onClick={() =>
                  handleJumpToProject(reducedIndex + 1, activeProjects.length)
                }
                disabled={reducedIndex === activeProjects.length - 1}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-white/80 dark:bg-white/[0.06] border border-slate-200 dark:border-white/15 text-xs font-bold disabled:opacity-35 cursor-pointer"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex items-center gap-1.5">
              {activeProjects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setReducedIndex(idx)}
                  aria-label={`View ${project.title}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === reducedIndex
                      ? "w-6 bg-[#f97316]"
                      : "w-2 bg-slate-300 dark:bg-white/25"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <ScrollFolderStage
          key={filter}
          activeProjects={activeProjects}
          filter={filter}
          buildCountLabel={buildCountLabel}
          onFilterChange={handleFilterChange}
          onJumpToProject={handleJumpToProject}
          trackRef={trackRef}
        />
      )}
    </section>
  );
}
