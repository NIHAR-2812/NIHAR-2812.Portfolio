"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";

const ACADEMIC_MILESTONES = [
  {
    id: "01",
    degree: "Secondary (SSC)",
    stream: "1ST - 10TH",
    institution: "Shardashram Vidyamandir English Medium High School",
    location: "Mumbai",
    duration: "2012 - 2022",
    scoreLabel: "10th (SSC) Score",
    score: "90%",
    logoSrc: "/svm.jpg",
    initials: "SVM",
    highlights: [
      "Completed foundational schooling from 1st to 10th standard (SSC).",
      "Graduated with 90% aggregate in Secondary School Certificate examinations.",
    ],
  },
  {
    id: "02",
    degree: "Higher Secondary (HSC)",
    stream: "SCIENCE STREAM",
    institution: "Jai Bharat Junior College of Commerce, Science and Arts",
    location: "Mumbai",
    duration: "2022 - 2024",
    scoreLabel: "12th (HSC) & MHT-CET",
    score: "67% · 85.6%ile CET",
    logoSrc: "/jaibharat.png",
    initials: "JB",
    highlights: [
      "Completed Higher Secondary education in Science Stream.",
      "Scored 67% in 12th (HSC) and 85.6%ile in MHT-CET.",
    ],
  },
  {
    id: "03",
    degree: "Bachelor of Technology",
    stream: "ELECTRONICS & COMPUTER SCIENCE",
    institution: "Shah & Anchor Kutchhi Engineering College (SAKEC)",
    location: "Mumbai",
    duration: "2024 - PRESENT",
    scoreLabel: "Current CGPA",
    score: "8.5 / 10",
    logoSrc: "/sakec.png",
    initials: "SAKEC",
    highlights: [
      "Pursuing B.Tech in Electronics & Computer Science at SAKEC.",
      "Maintaining an 8.5/10 CGPA while architecting full-stack web & AI systems.",
    ],
  },
];

function InstitutionLogo({ logoSrc, initials, institution, size = "md" }) {
  const [failed, setFailed] = useState(false);

  const dims =
    size === "lg"
      ? "w-16 h-16 md:w-20 md:h-20 rounded-2xl p-2.5"
      : "w-11 h-11 rounded-xl p-1.5";

  return (
    <div
      className={`${dims} bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden shrink-0`}
    >
      {logoSrc && !failed ? (
        <img
          src={logoSrc}
          alt={`${institution} Logo`}
          onError={() => setFailed(true)}
          className="w-full h-full object-contain"
        />
      ) : (
        <span className="font-mono text-xs font-black tracking-wider text-slate-900">
          {initials}
        </span>
      )}
    </div>
  );
}

export default function AcademicTimeline() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.4,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const totalSteps = ACADEMIC_MILESTONES.length;
    const next = Math.min(
      totalSteps - 1,
      Math.max(0, Math.floor(latest * totalSteps - 0.001))
    );
    if (latest >= 0.66) {
      setActiveIndex(2);
    } else if (latest >= 0.33) {
      setActiveIndex(1);
    } else {
      setActiveIndex(next >= 0 ? 0 : 0);
    }
  });

  const scrollToMilestone = (index) => {
    if (typeof window === "undefined" || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, containerRef.current.offsetHeight - window.innerHeight);
    const targetProgress =
      index === 0 ? 0.05 : index === ACADEMIC_MILESTONES.length - 1 ? 0.95 : 0.5;
    window.scrollTo({
      top: sectionTop + targetProgress * scrollable,
      behavior: "smooth",
    });
  };

  const activeMilestone = ACADEMIC_MILESTONES[activeIndex];

  return (
    <section
      ref={containerRef}
      className="relative w-full border-t border-slate-200 dark:border-white/10 pt-20 md:pt-0 md:h-[250vh]"
    >
      {/* Desktop (>= 768px): Sticky Scroll-Linked Timeline */}
      <div className="hidden md:flex md:sticky md:top-24 md:min-h-[calc(100vh-7rem)] flex-col justify-center py-10">
        <div className="flex items-end justify-between gap-4 mb-12">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.25em] text-[#f97316] uppercase mb-2">
              Education Chronology
            </p>
            <h3 className="text-3xl lg:text-5xl font-black uppercase tracking-tight text-slate-900 dark:text-white">
              Academic Foundation
            </h3>
          </div>
          <span className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-slate-500 dark:text-white/50 tabular-nums">
            0{activeIndex + 1} / 0{ACADEMIC_MILESTONES.length} · Scroll to explore
          </span>
        </div>

        <div className="grid grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Interactive Spine & Institution Nodes */}
          <div className="col-span-5 relative pl-6">
            {/* Track Background Line */}
            <div className="absolute left-[45px] top-8 bottom-8 w-[2px] bg-slate-200 dark:bg-white/10 rounded-full" />
            {/* Scroll-Driven Active #f97316 Spine */}
            <motion.div
              style={{ scaleY: smoothProgress, transformOrigin: "top" }}
              className="absolute left-[45px] top-8 bottom-8 w-[2px] bg-[#f97316] rounded-full shadow-[0_0_12px_rgba(249,115,22,0.5)]"
            />

            <div className="flex flex-col gap-10">
              {ACADEMIC_MILESTONES.map((item, idx) => {
                const isActive = idx === activeIndex;
                const isPassed = idx <= activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToMilestone(idx)}
                    className={`relative flex items-center gap-5 text-left group cursor-pointer transition-opacity duration-300 ${
                      isActive ? "opacity-100" : isPassed ? "opacity-80 hover:opacity-100" : "opacity-55 hover:opacity-90"
                    }`}
                  >
                    {/* Logo Badge with Active Halo */}
                    <div
                      className={`relative z-10 rounded-2xl p-1 transition-all duration-300 ${
                        isActive
                          ? "ring-2 ring-[#f97316] ring-offset-4 ring-offset-slate-50 dark:ring-offset-[#050505] shadow-lg shadow-orange-500/20"
                          : "ring-1 ring-slate-200 dark:ring-white/10"
                      }`}
                    >
                      <InstitutionLogo
                        logoSrc={item.logoSrc}
                        initials={item.initials}
                        institution={item.institution}
                        size="md"
                      />
                    </div>

                    <div className="min-w-0">
                      <span
                        className={`font-mono text-[11px] font-bold tracking-[0.2em] uppercase transition-colors ${
                          isActive ? "text-[#f97316]" : "text-slate-400 dark:text-white/40"
                        }`}
                      >
                        {item.duration}
                      </span>
                      <h4 className="text-lg font-black tracking-tight text-slate-900 dark:text-white truncate">
                        {item.degree}
                      </h4>
                      <p className="text-xs font-medium text-slate-500 dark:text-white/55 truncate">
                        {item.institution}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Elevated Milestone Detail Card */}
          <div className="col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMilestone.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="relative p-8 lg:p-10 rounded-[2rem] bg-white/80 dark:bg-white/[0.04] backdrop-blur-2xl border border-slate-200 dark:border-white/10 shadow-xl shadow-slate-200/50 dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.55)] overflow-hidden"
              >
                {/* Ambient Orange Corner Glow */}
                <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#f97316]/15 blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-6 mb-8">
                    <div className="flex items-center gap-5">
                      <InstitutionLogo
                        logoSrc={activeMilestone.logoSrc}
                        initials={activeMilestone.initials}
                        institution={activeMilestone.institution}
                        size="lg"
                      />
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full bg-[#f97316]/10 border border-[#f97316]/25 text-[#f97316] font-mono text-[10px] font-bold tracking-[0.2em] uppercase mb-2">
                          {activeMilestone.duration}
                        </span>
                        <h4 className="text-2xl lg:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                          {activeMilestone.degree}
                        </h4>
                        <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#f97316] mt-1">
                          {activeMilestone.stream}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0 px-4 py-2.5 rounded-2xl bg-slate-100/80 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10">
                      <p className="text-[10px] font-bold tracking-widest uppercase text-slate-500 dark:text-white/50">
                        {activeMilestone.scoreLabel}
                      </p>
                      <p className="text-lg lg:text-xl font-black text-slate-900 dark:text-white mt-0.5">
                        {activeMilestone.score}
                      </p>
                    </div>
                  </div>

                  <p className="text-base lg:text-lg font-bold text-slate-800 dark:text-white/90 mb-5">
                    {activeMilestone.institution}
                  </p>

                  <ul className="space-y-3 border-t border-slate-200 dark:border-white/10 pt-5">
                    {activeMilestone.highlights.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-3 text-sm lg:text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f97316] mt-2 shrink-0" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Mobile (< 768px): Non-Sticky Vertical Timeline */}
      <div className="md:hidden">
        <div className="mb-10">
          <p className="font-mono text-[11px] font-bold tracking-[0.25em] text-[#f97316] uppercase mb-2">
            Education Chronology
          </p>
          <h3 className="text-3xl font-black uppercase tracking-tight text-slate-900 dark:text-white">
            Academic Foundation
          </h3>
        </div>

        <div className="relative pl-6 space-y-6">
          <div className="absolute left-2.5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#f97316] via-[#f97316]/60 to-slate-200 dark:to-white/10" />

          {ACADEMIC_MILESTONES.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative p-5 rounded-3xl bg-white/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 shadow-md"
            >
              <span className="absolute -left-[22px] top-7 w-3 h-3 rounded-full bg-[#f97316] ring-4 ring-slate-50 dark:ring-[#050505]" />

              <div className="flex items-start justify-between gap-3 mb-4">
                <InstitutionLogo
                  logoSrc={item.logoSrc}
                  initials={item.initials}
                  institution={item.institution}
                  size="md"
                />
                <span className="px-3 py-1 rounded-full bg-[#f97316]/10 border border-[#f97316]/25 text-[#f97316] font-mono text-[10px] font-bold tracking-wider uppercase">
                  {item.duration}
                </span>
              </div>

              <h4 className="text-xl font-black text-slate-900 dark:text-white">
                {item.degree}
              </h4>
              <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#f97316] mt-0.5 mb-2">
                {item.stream}
              </p>
              <p className="text-sm font-semibold text-slate-700 dark:text-white/80 mb-3">
                {item.institution}
              </p>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/10 text-xs font-bold text-slate-900 dark:text-white mb-3">
                <span className="text-slate-500 dark:text-white/50 font-semibold">
                  {item.scoreLabel}:
                </span>
                <span>{item.score}</span>
              </div>

              <ul className="space-y-1.5 border-t border-slate-200 dark:border-white/10 pt-3">
                {item.highlights.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f97316] mt-1.5 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
