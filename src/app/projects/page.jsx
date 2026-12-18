"use client";

import Header from "@/components/sections/Header";
import Footer from "@/components/sections/Footer";
import ProjectsFolderShowcase from "@/components/sections/ProjectsFolderShowcase";

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050505] text-slate-900 dark:text-white transition-colors duration-300 overflow-x-clip">
      <Header />
      <main>
        <ProjectsFolderShowcase />
      </main>
      <Footer />
    </div>
  );
}
