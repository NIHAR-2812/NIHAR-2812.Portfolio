"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react"; 
import { useState, useEffect } from "react";
import { useCardStage } from "../HeroAboutCardStage";

const LiveClock = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const options = { 
        timeZone: "Asia/Kolkata", 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: false
      };
      setTime(now.toLocaleTimeString('en-US', options));
    };
    
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="font-bold text-3xl text-slate-900 dark:text-white transition-colors duration-300">
      {time} <span className="text-sm font-normal text-slate-500 dark:text-slate-400">(IST)</span>
    </span>
  );
};

export default function About() {
  const stage = useCardStage();

  return (
    <section id="about" className="relative w-full max-w-7xl mx-auto px-6 py-24 md:py-32 scroll-mt-20">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        
        <div className="md:col-span-5 flex flex-col">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xl tracking-[0.2em] font-medium text-slate-900 dark:text-white mb-8 uppercase transition-colors duration-300"
          >
            Developer
          </motion.h2>
          
          {/* Mobile & Tablet (< 1024px): keep static photo */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:hidden group relative w-full h-[500px] md:h-[600px] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-2xl shadow-[#f97316]/5 border border-transparent dark:border-white/10"
          >
            <img 
              src="/pfp.jpg" 
              alt="Nihar Padave" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
          </motion.div>

          {/* Desktop (>= 1024px): matching dock slot for the floating ID card */}
          <div className="hidden lg:flex items-center justify-center w-full h-[600px]">
            <div
              ref={stage?.registerEndSlot}
              className="relative w-full max-w-[400px] aspect-[320/460] rounded-2xl border border-dashed border-slate-300/80 dark:border-white/15 bg-slate-100/40 dark:bg-white/[0.02] flex items-center justify-center"
            >
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-slate-400 dark:text-white/25 select-none">
                ID Dock
              </span>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="md:col-span-7 flex flex-col justify-center border-l-4 border-[#f97316] pl-6 md:pl-10 mt-10 md:mt-16"
        >
          <div className="space-y-6 text-slate-600 dark:text-slate-300 text-lg md:text-xl leading-relaxed transition-colors duration-300">
            <p>
              I am a B.Tech <span className="font-bold text-slate-900 dark:text-white">Electronics and Computer Science</span> engineering student at <span className="font-bold text-slate-900 dark:text-white">SAKEC</span> passionate about <span className="font-bold text-slate-900 dark:text-white">Full Stack Development</span> and UI/UX Architecture. I specialize in building scalable applications that solve real operational problems and align with sustainable development goals.
            </p>
            <p>
              My passion lies in architecting <span className="font-bold text-slate-900 dark:text-white">enterprise-grade MERN stacks</span> and innovating with <span className="font-bold text-slate-900 dark:text-white">AI/ML</span> to solve critical issues — transforming complexity into intuitive, high-converting digital experiences.
            </p>
          </div>

          <div className="w-full h-px bg-slate-200 dark:bg-slate-800 my-10 transition-colors duration-300" />

          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-4 transition-colors duration-300">Technical Toolkit</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="font-bold text-slate-900 dark:text-white mb-1 transition-colors duration-300">Languages:</p>
                <p className="text-slate-600 dark:text-slate-400 transition-colors duration-300">Python, SQL, JavaScript, Java(OOP), C/C++</p>
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white mb-1 transition-colors duration-300">Web/Mobile:</p>
                <p className="text-slate-600 dark:text-slate-400 transition-colors duration-300">React.js, Next.js, Node.js, Express.js, Flutter</p>
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white mb-1 transition-colors duration-300">Tools & DB:</p>
                <p className="text-slate-600 dark:text-slate-400 transition-colors duration-300">MongoDB, FastAPI, Django, Figma</p>
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-slate-200 dark:bg-slate-800 my-10 transition-colors duration-300" />

          <div className="mb-8">
            <p className="font-bold text-slate-900 dark:text-white mb-2 transition-colors duration-300">Based and work in Mumbai, India</p>
            <LiveClock />
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 mt-4">
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/in/niharpadave281206/" className="w-10 h-10 rounded-full bg-[#0077b5] text-white flex items-center justify-center hover:-translate-y-1 transition-transform border border-transparent dark:border-slate-700">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="https://github.com/NIHAR-2812" className="w-10 h-10 rounded-full bg-[#333] dark:bg-slate-800 text-white flex items-center justify-center hover:-translate-y-1 transition-transform border border-transparent dark:border-slate-700">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
              <a href="https://www.instagram.com/niharrr_.28/" className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white flex items-center justify-center hover:-translate-y-1 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
              </a>
            </div>

            <a 
              href="/niharpadave_resume.pdf"
              target="_blank"
              className="bg-[#f97316] text-white font-bold tracking-widest text-sm px-8 py-4 rounded-full flex items-center gap-3 hover:bg-[#ea580c] transition-colors shadow-lg shadow-orange-500/30"
            >
              RESUMÉ
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>

        </motion.div>
      </div>
    </section>
  );
}