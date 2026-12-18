"use client";

import { useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { RotateCw } from "lucide-react";

export default function AboutCard3D() {
  const [isFlipped, setIsFlipped] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 260, damping: 24 });
  const springY = useSpring(mouseY, { stiffness: 260, damping: 24 });

  const rotateX = useTransform(springY, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(springX, [-0.5, 0.5], ["-12deg", "12deg"]);

  const glareX = useTransform(springX, [-0.5, 0.5], ["100%", "0%"]);
  const glareY = useTransform(springY, [-0.5, 0.5], ["100%", "0%"]);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.22) 0%, rgba(249,115,22,0.08) 32%, rgba(255,255,255,0) 65%)`;

  const shadowX = useTransform(springX, [-0.5, 0.5], ["24px", "-24px"]);
  const shadowY = useTransform(springY, [-0.5, 0.5], ["24px", "-24px"]);
  const cardShadow = useMotionTemplate`${shadowX} ${shadowY} 50px rgba(0, 0, 0, 0.32)`;

  const handlePointerMove = (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const toggleFlip = () => setIsFlipped((prev) => !prev);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div
        className="relative w-[290px] sm:w-[320px] md:w-[340px] h-[420px] sm:h-[450px] md:h-[470px]"
        style={{ perspective: "1200px" }}
      >
        {/* Outer Cursor-Tilt Layer */}
        <motion.div
          role="button"
          tabIndex={0}
          aria-pressed={isFlipped}
          aria-label="Flip developer ID card to view quick specs"
          onClick={toggleFlip}
          onKeyDown={handleKeyDown}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{
            rotateX,
            rotateY,
            boxShadow: cardShadow,
            transformStyle: "preserve-3d",
          }}
          className="relative w-full h-full rounded-3xl cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f97316]"
        >
          {/* Inner 180° Flip Layer */}
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 210, damping: 22 }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative w-full h-full rounded-3xl"
          >
            {/* FRONT FACE */}
            <div
              style={{ backfaceVisibility: "hidden", transformStyle: "preserve-3d" }}
              className="absolute inset-0 rounded-3xl bg-[#0a0a0a] border border-slate-900/15 dark:border-white/15 overflow-hidden"
            >
              {/* Full-bleed portrait */}
              <img
                src="/pfp.jpg"
                alt="Nihar Padave"
                className="absolute inset-0 w-full h-full object-cover opacity-90 contrast-110"
              />

              {/* Dark vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/20 pointer-events-none" />

              {/* Glare / holographic sheen */}
              <motion.div
                className="absolute inset-0 pointer-events-none mix-blend-overlay z-30"
                style={{ background: glareBackground }}
              />

              {/* Subtle Orange Corner Accents */}
              <span className="absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#f97316] rounded-tl-sm z-20 pointer-events-none" />
              <span className="absolute top-3.5 right-3.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#f97316] rounded-tr-sm z-20 pointer-events-none" />
              <span className="absolute bottom-3.5 left-3.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#f97316] rounded-bl-sm z-20 pointer-events-none" />
              <span className="absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#f97316] rounded-br-sm z-20 pointer-events-none" />

              {/* Top Metadata Layer */}
              <div
                style={{ transform: "translateZ(20px)" }}
                className="relative z-20 px-6 pt-6 flex items-center justify-between"
              >
                <span className="font-mono text-[10px] font-bold tracking-[0.22em] text-white/75">
                  NP // 028
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[9px] font-bold tracking-widest uppercase text-white/90">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Online
                </span>
              </div>

              {/* Bottom Identity Layer */}
              <div
                style={{ transform: "translateZ(26px)" }}
                className="absolute bottom-0 inset-x-0 p-6 flex flex-col items-start text-left z-20"
              >
                <p className="text-[#f97316] text-[10px] font-extrabold tracking-[0.25em] uppercase mb-1">
                  Full Stack &amp; UI/UX
                </p>
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-none">
                  Nihar Padave
                </h2>
                <div className="w-full flex items-center justify-between mt-4 pt-3 border-t border-white/15 text-[9px] font-mono font-bold tracking-[0.18em] text-white/60 uppercase">
                  <span>SAKEC · B.TECH</span>
                  <span className="inline-flex items-center gap-1 text-white/80">
                    <RotateCw className="w-3 h-3 text-[#f97316]" />
                    Flip
                  </span>
                </div>
              </div>
            </div>

            {/* BACK FACE (Quick Specs) */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                transformStyle: "preserve-3d",
              }}
              className="absolute inset-0 rounded-3xl bg-white dark:bg-[#0d0d0d] text-slate-900 dark:text-white border border-slate-200 dark:border-white/15 p-6 flex flex-col justify-between overflow-hidden"
            >
              {/* Glare / sheen */}
              <motion.div
                className="absolute inset-0 pointer-events-none opacity-60 dark:opacity-100 mix-blend-overlay z-10"
                style={{ background: glareBackground }}
              />

              {/* Subtle Orange Corner Accents */}
              <span className="absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#f97316] rounded-tl-sm pointer-events-none" />
              <span className="absolute top-3.5 right-3.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#f97316] rounded-tr-sm pointer-events-none" />
              <span className="absolute bottom-3.5 left-3.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#f97316] rounded-bl-sm pointer-events-none" />
              <span className="absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#f97316] rounded-br-sm pointer-events-none" />

              <div style={{ transform: "translateZ(18px)" }} className="relative z-20">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10">
                  <span className="font-mono text-[10px] font-bold tracking-[0.22em] text-[#f97316] uppercase">
                    Quick Specs
                  </span>
                  <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-slate-400 dark:text-white/40">
                    NP // 028
                  </span>
                </div>

                <div className="mt-4 space-y-3 text-xs">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-white/40">
                      Degree
                    </p>
                    <p className="font-bold text-slate-900 dark:text-white mt-0.5">
                      B.Tech Electronics &amp; Computer Science
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-white/40">
                      Institution
                    </p>
                    <p className="font-semibold text-slate-700 dark:text-white/85 mt-0.5">
                      Shah &amp; Anchor Kutchhi Engineering College (SAKEC)
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-white/40">
                      Base Location
                    </p>
                    <p className="font-semibold text-slate-700 dark:text-white/85 mt-0.5">
                      Bhandup West, Mumbai
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-white/40">
                      Primary Stack
                    </p>
                    <p className="font-medium text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                      Next.js · React · TypeScript · FastAPI · Node.js · PostgreSQL · Flutter
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-white/40">
                      GitHub
                    </p>
                    <a
                      href="https://github.com/NIHAR-2812"
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 font-mono font-bold text-[#f97316] hover:underline mt-0.5"
                    >
                      @NIHAR-2812
                    </a>
                  </div>
                </div>
              </div>

              <div
                style={{ transform: "translateZ(18px)" }}
                className="relative z-20 pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-2"
              >
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold tracking-wider uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Available
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold tracking-wider uppercase text-slate-400 dark:text-white/50">
                  <RotateCw className="w-3 h-3 text-[#f97316]" />
                  Flip back
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle tap hint (especially helpful on touch devices) */}
      <p className="mt-3 text-[11px] font-mono tracking-widest uppercase text-slate-400 dark:text-white/40 md:hidden">
        Tap to flip ↻
      </p>
    </div>
  );
}
