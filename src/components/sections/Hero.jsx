"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import IDCard from "../ui/IDCard";
import { useCardStage } from "../HeroAboutCardStage";

function LanyardClasp() {
  return (
    <>
      {/* Flat Orange Lanyard Strap */}
      <div className="absolute -top-[500px] left-1/2 -translate-x-1/2 w-16 h-[510px] pointer-events-none drop-shadow-xl">
        <div className="w-full h-full bg-[#ea580c]" />
      </div>

      {/* Minimalist Metal Clip connecting the strap */}
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-8 bg-gradient-to-b from-gray-300 to-gray-500 rounded-sm shadow-xl flex items-center justify-center border border-gray-600 z-30">
        <div className="w-12 h-1 bg-gray-700/50 rounded-full shadow-inner" />
      </div>
    </>
  );
}

export default function Hero() {
  const stage = useCardStage();
  const { scrollY } = useScroll();
  const recoilY = useTransform(scrollY, [0, 60, 110, 150], [0, 0, -34, -28]);
  const recoilOpacity = useTransform(scrollY, [0, 60, 150], [1, 1, 0.85]);

  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen pt-10 w-full overflow-hidden bg-transparent">
      
      {/* Gridlines - Only visible in dark mode */}
      <div 
        className="absolute inset-0 z-0 hidden dark:block opacity-[0.04] pointer-events-none"
        style={{ 
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `, 
          backgroundSize: '50px 50px' 
        }} 
      />

      <div className="relative w-full flex flex-col items-center justify-center z-10 mt-12 md:mt-0">
        
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute left-[5%] top-[-40px] md:top-[-60px]"
        >
          <p className="text-[#f97316] font-bold tracking-[0.3em] text-xs md:text-sm">
            HELLO! I&apos;M
          </p>
        </motion.div>

        {/* GUARANTEED WHITE TEXT IN DARK MODE */}
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className="text-[11.5vw] md:text-[12vw] font-black text-slate-900 dark:text-white whitespace-nowrap tracking-[-0.02em] leading-none select-none text-center w-full transition-colors duration-500"
        >
          NIHAR PADAVE
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="absolute right-[5%] bottom-[-60px] md:bottom-[-80px] text-right"
        >
          <p className="text-[#f97316] font-bold tracking-[0.2em] text-xs md:text-sm max-w-[200px] md:max-w-[300px]">
            I BUILD SCALABLE WEB APPS &amp; UI/UX ARCHITECTURE!
          </p>
        </motion.div>
      </div>
      
      {/* Centering Wrapper for the Lanyard Clasp & Start Slot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-20 lg:z-auto">
        {/* Mobile & Tablet (< 1024px): keep card hanging normally in front of display text */}
        <div className="relative z-20 lg:hidden pointer-events-auto">
          <motion.div
            initial={{ y: -200, rotateZ: 35, opacity: 0 }}
            animate={{ y: 0, rotateZ: 0, opacity: 1 }}
            transition={{ 
              type: "spring", 
              stiffness: 150, 
              damping: 8,
              mass: 1.5,
              delay: 2
            }}
            style={{ transformOrigin: "top center" }}
            className="relative w-[280px] md:w-[320px] h-[400px] md:h-[460px] will-change-transform"
          >
            <LanyardClasp />
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 2 }}
              className="relative z-10 w-full h-full"
            >
              <IDCard className="w-full h-full" />
            </motion.div>
          </motion.div>
        </div>

        {/* Desktop (>= 1024px): anchored ribbon/clasp with recoil + static start slot */}
        <div className="hidden lg:block relative w-[320px] h-[460px]">
          <div
            ref={stage?.registerStartSlot}
            className="w-full h-full"
            aria-hidden="true"
          />
          <motion.div
            style={{ y: recoilY, opacity: recoilOpacity }}
            className="absolute inset-0 z-30 pointer-events-none"
          >
            <motion.div
              initial={{ y: -200, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 14,
                delay: 1.5,
              }}
              className="relative w-full h-full"
            >
              <LanyardClasp />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.5 }}
        className="absolute bottom-10 z-30"
      >
        <Link 
          href="#about"
          className="w-12 h-12 rounded-full border border-slate-300 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors bg-white/50 dark:bg-black/50 backdrop-blur-md shadow-lg hover:-translate-y-1"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>
        </Link>
      </motion.div>

    </section>
  );
}