"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import AboutCard3D from "@/components/ui/AboutCard3D";
import SkillsGlobe from "@/components/sections/SkillsGlobe";
import AcademicTimeline from "@/components/sections/AcademicTimeline";

const ACADEMIC_METRICS = [
  { label: "CGPA", value: "8.5", unit: "/10" },
  { label: "MHT-CET", value: "85.6", unit: "%ile" },
  { label: "12th (HSC)", value: "67", unit: "%" },
  { label: "10th (SSC)", value: "90", unit: "%" },
];

function LiveClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      );
    };

    const rafId = requestAnimationFrame(updateClock);
    const interval = setInterval(updateClock, 1000);
    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(interval);
    };
  }, []);

  return (
    <span className="font-bold text-2xl text-slate-900 dark:text-white transition-colors duration-300 tabular-nums">
      {time || "--:--"}{" "}
      <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
        (IST)
      </span>
    </span>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050505] text-slate-900 dark:text-white transition-colors duration-300 overflow-x-clip">
      <Header />

      <main className="pt-28 md:pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto flex flex-col gap-24 md:gap-28">
        {/* 1. EDITORIAL BENTO / SPLIT HERO WITH 3D DIGITAL CARD & MERGED METRICS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Standalone 3D Digital Developer Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5 relative rounded-[2rem] border border-slate-200/90 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] backdrop-blur-xl p-6 sm:p-10 flex items-center justify-center overflow-hidden shadow-xl shadow-slate-200/40 dark:shadow-none"
          >
            {/* Subtle Radial + Grid Backdrop */}
            <div
              className="absolute inset-0 opacity-40 dark:opacity-15 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(148,163,184,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.22) 1px, transparent 1px)",
                backgroundSize: "32px 32px",
              }}
            />
            <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-[#f97316]/15 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-slate-400/15 dark:bg-white/[0.05] blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <AboutCard3D />
            </div>
          </motion.div>

          {/* Right Column: Eyebrow, Headline, Tight Bio, Merged Academic Metrics & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <div className="inline-flex w-max items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f97316]/10 border border-[#f97316]/25 text-[#f97316] font-mono text-[11px] font-bold tracking-[0.2em] uppercase mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f97316]" />
              B.Tech ECS Engineer • SAKEC • Mumbai
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.04] mb-5">
              निहार पाडावे।
            </h1>

            <div className="space-y-3 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mb-7">
              <p className="text-slate-900 dark:text-white font-bold">
                Build. Break. Repeat.
              </p>
              <p>
                I am an Engineering student at{" "}
                <span className="font-bold text-slate-900 dark:text-white">
                  SAKEC
                </span>{" "}
                passionate about{" "}
                <span className="font-bold text-slate-900 dark:text-white border-b border-[#f97316]/60 pb-0.5">
                  Full Stack Development
                </span>{" "}
                and UI/UX Architecture — architecting scalable MERN &amp;
                Next.js systems and innovating with{" "}
                <span className="font-bold text-slate-900 dark:text-white">
                  AI/ML
                </span>{" "}
                to turn complex operational problems into intuitive products.
              </p>
            </div>

            {/* Role Pills */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              {[
                { icon: "</>", text: "Full-Stack" },
                { icon: "⚡", text: "UI/UX Architecture" },
                { icon: "💼", text: "Freelancer" },
              ].map((pill) => (
                <div
                  key={pill.text}
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] text-xs sm:text-sm font-semibold text-slate-700 dark:text-white/85"
                >
                  <span className="text-[#f97316]">{pill.icon}</span>
                  {pill.text}
                </div>
              ))}
            </div>

            {/* Merged Academic Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
              {ACADEMIC_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="group p-4 rounded-2xl bg-white/70 dark:bg-white/[0.04] backdrop-blur-md border border-slate-200/90 dark:border-white/10 hover:border-[#f97316]/50 hover:-translate-y-1 transition-all duration-300"
                >
                  <p className="text-[10px] font-bold tracking-widest uppercase text-slate-500 dark:text-white/50 mb-1.5 group-hover:text-[#f97316] transition-colors">
                    {metric.label}
                  </p>
                  <p className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-none">
                    {metric.value}
                    <span className="text-sm font-bold text-slate-400 dark:text-white/40 ml-0.5">
                      {metric.unit}
                    </span>
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Row: Mumbai Clock + Socials + Resumé CTA */}
            <div className="flex flex-wrap items-center justify-between gap-6 pt-6 border-t border-slate-200 dark:border-white/10">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">
                  Mumbai, India
                </p>
                <LiveClock />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex bg-white/80 dark:bg-white/5 rounded-full p-1.5 border border-slate-200 dark:border-white/10">
                  <a
                    href="https://github.com/NIHAR-2812"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 transition-transform"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/niharpadave281206/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-full bg-[#0077b5] text-white flex items-center justify-center hover:scale-110 transition-transform -ml-2 border-2 border-white dark:border-[#0a0a0a]"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                  </a>
                  <a
                    href="https://www.instagram.com/niharrr_.28/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center hover:scale-110 transition-transform -ml-2 border-2 border-white dark:border-[#0a0a0a]"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                  </a>
                </div>

                <a
                  href="/niharpadave_resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#f97316] text-white font-bold tracking-widest text-xs px-7 py-3.5 rounded-full flex items-center gap-2.5 hover:bg-[#ea580c] transition-colors shadow-lg shadow-orange-500/20"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                  RESUMÉ
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 2. CENTRAL INTERACTIVE SKILLS GLOBE */}
        <SkillsGlobe />

        {/* 3. SCROLL-DRIVEN ACADEMIC FOUNDATION TIMELINE */}
        <AcademicTimeline />
      </main>

      <Footer />
    </div>
  );
}
