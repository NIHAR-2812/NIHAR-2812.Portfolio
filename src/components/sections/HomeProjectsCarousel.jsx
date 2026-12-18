"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";

const HOME_PROJECTS = [
  {
    id: "01",
    tag: "ECO-TOURISM GOVERNANCE",
    highlight: "IEEE Conference Paper Accepted",
    title: "Vanantara",
    description:
      "Eco-tourism digital governance platform built with Next.js, FastAPI, and PostgreSQL featuring carrying-capacity enforcement and Haversine geospatial redistribution.",
    techStack: ["Next.js", "FastAPI", "PostgreSQL"],
    image: "/project-images/vanantara.png",
    github: "https://github.com/NIHAR2812/vanantara",
    live: "https://cultural-tourism-gamma.vercel.app",
  },
  {
    id: "02",
    tag: "WORKFORCE OPTIMIZATION",
    highlight: "~34 Employees Automated",
    title: "Smart Roster",
    description:
      "Workforce scheduling and optimization platform using React.js, TypeScript, Ant Design, Python FastAPI, SQLite, and Google OR-Tools CP-SAT to automate shift assignments across ~34 employees.",
    techStack: ["React", "TypeScript", "FastAPI", "OR-Tools", "SQLite"],
    image: "/project-images/smart-roster.png",
    github: "https://github.com/NIHAR-2812/datastraw-smart-roster",
    live: "https://datastraw-smart-roster-one.vercel.app",
  },
  {
    id: "03",
    tag: "AI COLLABORATION",
    highlight: "WebRTC + Groq Llama 3",
    title: "IntellMeet",
    description:
      "AI-powered enterprise collaboration and video conferencing platform built with React.js, Node.js, WebRTC, Socket.io, MongoDB, and Groq Llama 3 for meeting summarization, action-item extraction, Kanban boards, and docs.",
    techStack: ["React", "Node.js", "WebRTC", "Socket.io", "MongoDB", "Llama 3"],
    image: "/project-images/intellmeet.png",
    github: "https://github.com/NIHAR2812/intellmeet",
    live: null,
  },
];

function ProjectGlassCardContent({ project, isActive }) {
  return (
    <div className="group relative flex h-full flex-col justify-between rounded-[2rem] bg-[#09090b] border border-slate-900/15 dark:border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_24px_50px_-15px_rgba(15,23,42,0.25)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_24px_60px_-15px_rgba(0,0,0,0.65)] overflow-hidden">
      {/* Full-Bleed Edge-to-Edge Project Screenshot (z-0) */}
      <div className="absolute inset-0 z-0 h-full w-full overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className={`h-full w-full object-cover object-top transition-transform duration-700 ease-out ${
            isActive
              ? "scale-[1.02] group-hover:scale-[1.05]"
              : "scale-100 group-hover:scale-[1.05]"
          }`}
        />
      </div>

      {/* Layered Readability Scrim (z-10) */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-[32%] bg-gradient-to-b from-black/65 via-black/15 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/95 via-[#09090b]/78 to-[#09090b]/20 transition-colors duration-500 group-hover:from-[#09090b]/98" />
      </div>

      {/* Foreground Card Content (z-20) */}
      <div className="relative z-20 flex h-full flex-col justify-between p-5 sm:p-6 md:p-7">
        {/* Top Metadata Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 min-w-0">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#f97316]/25 border border-[#f97316]/50 text-[#ffb38a] font-black text-[11px] tracking-wider shrink-0">
              {project.id}
            </span>
            <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-white/90 truncate pr-1">
              {project.tag}
            </span>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10px] font-bold tracking-wider uppercase text-white/90 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f97316]" />
            {project.highlight}
          </span>
        </div>

        {/* Bottom Content Stack Over Scrim */}
        <div>
          <motion.div
            initial={false}
            animate={{ y: isActive ? 0 : 6, opacity: isActive ? 1 : 0.85 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
          >
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight mb-2 bg-gradient-to-r from-white via-white to-[#ffb38a] bg-clip-text text-transparent drop-shadow-[0_3px_14px_rgba(0,0,0,0.85)]">
              {project.title}
            </h3>
          </motion.div>

          <p className="text-xs sm:text-sm leading-relaxed text-zinc-200/95 drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)] mb-4 line-clamp-3">
            {project.description}
          </p>

          {/* Tech Stack Chips */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[10px] sm:text-[11px] font-semibold text-zinc-100"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-white/15">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-xs font-bold tracking-wider uppercase text-white hover:border-[#f97316] hover:text-[#ffb38a] transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              GitHub
            </a>

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f97316] text-white text-xs font-bold tracking-wider uppercase hover:bg-[#ea580c] transition-colors shadow-lg shadow-orange-500/30"
              >
                Live
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function DesktopCubeCard({ project, index, isActive, smoothProgress, cardRef }) {
  const totalShifts = HOME_PROJECTS.length - 1;
  const offset = useTransform(smoothProgress, [0, 1], [index, index - totalShifts]);
  const rotateY = useTransform(offset, [-2, -1, 0, 1, 2], [30, 30, 0, -30, -30]);
  const scale = useTransform(offset, [-2, -1, 0, 1, 2], [0.85, 0.9, 1, 0.9, 0.85]);
  const opacity = useTransform(offset, [-2, -1, 0, 1, 2], [0.3, 0.6, 1, 0.6, 0.3]);
  const transformOrigin = useTransform(offset, (d) => (d < 0 ? "right center" : "left center"));

  return (
    <motion.div
      ref={cardRef}
      style={{
        rotateY,
        scale,
        opacity,
        transformOrigin,
        transformStyle: "preserve-3d",
      }}
      className="shrink-0 w-[560px] lg:w-[640px] xl:w-[700px] h-[420px] md:h-[460px] will-change-transform"
    >
      <ProjectGlassCardContent project={project} isActive={isActive} />
    </motion.div>
  );
}

function MobileCubeCard({ project, index, isActive, scrollXProgress, cardRef }) {
  const totalShifts = HOME_PROJECTS.length - 1;
  const offset = useTransform(scrollXProgress, [0, 1], [index, index - totalShifts]);
  const rotateY = useTransform(offset, [-2, -1, 0, 1, 2], [18, 18, 0, -18, -18]);
  const scale = useTransform(offset, [-2, -1, 0, 1, 2], [0.92, 0.94, 1, 0.94, 0.92]);
  const opacity = useTransform(offset, [-2, -1, 0, 1, 2], [0.65, 0.78, 1, 0.78, 0.65]);
  const transformOrigin = useTransform(offset, (d) => (d < 0 ? "right center" : "left center"));

  return (
    <motion.div
      ref={cardRef}
      style={{
        rotateY,
        scale,
        opacity,
        transformOrigin,
        transformStyle: "preserve-3d",
      }}
      className="snap-center shrink-0 w-[84vw] max-w-[380px] h-[390px] sm:h-[420px] will-change-transform"
    >
      <ProjectGlassCardContent project={project} isActive={isActive} />
    </motion.div>
  );
}

export default function HomeProjectsCarousel() {
  const sectionRef = useRef(null);
  const firstDesktopCardRef = useRef(null);
  const mobileTrackRef = useRef(null);
  const mobileCardRefs = useRef([]);

  const [desktopStride, setDesktopStride] = useState(672);
  const [desktopSpacer, setDesktopSpacer] = useState(320);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.45,
  });

  const { scrollXProgress } = useScroll({
    container: mobileTrackRef,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (typeof window !== "undefined" && window.innerWidth >= 768) {
      const next = Math.min(
        HOME_PROJECTS.length - 1,
        Math.max(0, Math.round(latest * (HOME_PROJECTS.length - 1)))
      );
      setActiveIndex(next);
    }
  });

  useMotionValueEvent(scrollXProgress, "change", (latest) => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      const next = Math.min(
        HOME_PROJECTS.length - 1,
        Math.max(0, Math.round(latest * (HOME_PROJECTS.length - 1)))
      );
      setActiveIndex(next);
    }
  });

  useEffect(() => {
    const updateMeasurements = () => {
      const cardEl = firstDesktopCardRef.current;
      const stageEl = sectionRef.current;
      if (!cardEl || !stageEl) return;
      const cardWidth = cardEl.offsetWidth;
      const stageWidth = stageEl.clientWidth;
      if (cardWidth > 0 && stageWidth > 0) {
        const gap = 32; // matches gap-8
        setDesktopStride(cardWidth + gap);
        setDesktopSpacer(Math.max(0, (stageWidth - cardWidth) / 2));
      }
    };

    const rafId = requestAnimationFrame(updateMeasurements);
    const ro = new ResizeObserver(updateMeasurements);
    if (firstDesktopCardRef.current) ro.observe(firstDesktopCardRef.current);
    if (sectionRef.current) ro.observe(sectionRef.current);
    window.addEventListener("resize", updateMeasurements);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", updateMeasurements);
    };
  }, []);

  const totalShifts = HOME_PROJECTS.length - 1;
  const trackX = useTransform(smoothProgress, [0, 1], [0, -totalShifts * desktopStride]);

  const scrollToSlide = (targetIndex) => {
    const clamped = Math.min(HOME_PROJECTS.length - 1, Math.max(0, targetIndex));
    if (typeof window === "undefined") return;

    if (window.innerWidth >= 768 && sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const scrollableDistance = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
      const targetY = sectionTop + (clamped / totalShifts) * scrollableDistance;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    } else if (mobileCardRefs.current[clamped]) {
      mobileCardRefs.current[clamped].scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full border-t border-gray-200 dark:border-gray-800 mt-20 pt-20 pb-16 md:py-0 md:h-[260vh] scroll-mt-20"
    >
      <div className="md:sticky md:top-0 md:h-screen md:flex md:flex-col md:justify-center md:pt-20 md:pb-8 overflow-x-clip">
        {/* Ambient Glow Blobs for Glass Refraction */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute left-1/4 top-1/3 -translate-x-1/2 -translate-y-1/2 w-[360px] md:w-[520px] h-[360px] md:h-[520px] rounded-full bg-[#f97316]/15 dark:bg-[#f97316]/20 blur-[130px]" />
          <div className="absolute right-1/4 bottom-1/4 translate-x-1/3 w-[340px] md:w-[480px] h-[340px] md:h-[480px] rounded-full bg-slate-400/20 dark:bg-slate-500/15 blur-[140px]" />
        </div>

        {/* Section Header + Progress */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 mb-8 md:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[#f97316] font-bold tracking-[0.25em] text-xs uppercase mb-2">
              Selected Projects
            </p>
            <h2 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white tracking-tighter leading-none transition-colors duration-300">
              PROJECTS
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs font-bold tracking-[0.25em] text-slate-500 dark:text-white/50 tabular-nums">
              0{activeIndex + 1} / 0{HOME_PROJECTS.length}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous project"
                className="w-10 h-10 rounded-full bg-white/70 dark:bg-white/[0.06] backdrop-blur-xl border border-slate-900/10 dark:border-white/15 flex items-center justify-center text-slate-800 dark:text-white disabled:opacity-35 hover:border-[#f97316] hover:text-[#f97316] transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex === HOME_PROJECTS.length - 1}
                aria-label="Next project"
                className="w-10 h-10 rounded-full bg-white/70 dark:bg-white/[0.06] backdrop-blur-xl border border-slate-900/10 dark:border-white/15 flex items-center justify-center text-slate-800 dark:text-white disabled:opacity-35 hover:border-[#f97316] hover:text-[#f97316] transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
              </button>
            </div>
          </div>
        </div>

        {/* Desktop (>= 768px): Sticky Vertical-Scroll Horizontal Inward-Cube Stage */}
        <div
          className="hidden md:block relative z-10 w-full py-10 overflow-x-clip"
          style={{ perspective: "1400px" }}
        >
          <motion.div
            style={{
              x: trackX,
              paddingLeft: desktopSpacer,
              paddingRight: desktopSpacer,
              transformStyle: "preserve-3d",
            }}
            className="flex items-stretch gap-8 w-max"
          >
            {HOME_PROJECTS.map((project, index) => (
              <DesktopCubeCard
                key={project.id}
                project={project}
                index={index}
                isActive={activeIndex === index}
                smoothProgress={smoothProgress}
                cardRef={index === 0 ? firstDesktopCardRef : undefined}
              />
            ))}
          </motion.div>
        </div>

        {/* Mobile (< 768px): Touch Swipe Snap Horizontal Inward-Cube Track */}
        <div
          className="md:hidden relative z-10 w-full overflow-x-clip"
          style={{ perspective: "1400px" }}
        >
          <div
            ref={mobileTrackRef}
            className="flex items-stretch gap-4 overflow-x-auto snap-x snap-mandatory px-8 py-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {HOME_PROJECTS.map((project, index) => (
              <MobileCubeCard
                key={project.id}
                project={project}
                index={index}
                isActive={activeIndex === index}
                scrollXProgress={scrollXProgress}
                cardRef={(el) => {
                  mobileCardRefs.current[index] = el;
                }}
              />
            ))}
          </div>
        </div>

        {/* Dot Indicators */}
        <div className="relative z-10 flex items-center justify-center gap-2.5 mt-2">
          {HOME_PROJECTS.map((project, index) => {
            const isActive = activeIndex === index;
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => scrollToSlide(index)}
                aria-label={`Go to ${project.title}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "w-8 bg-[#f97316]"
                    : "w-2 bg-slate-300 dark:bg-white/25 hover:bg-slate-400 dark:hover:bg-white/45"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
