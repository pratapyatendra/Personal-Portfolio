"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";

// Components
import BootSequence from "@/components/BootSequence";
import InteractiveBackground from "@/components/InteractiveBackground";
import PipelineVisualizer from "@/components/PipelineVisualizer";
import PipelineFlow from "@/components/PipelineFlow";

const TYPING_ROLES = [
  "Data Engineer",
  "Azure Data Platform Engineer",
  "ETL Pipeline Developer",
  "Oracle PL/SQL Developer",
  "Spark & Databricks Engineer",
];

export default function Home() {
  const [isBooted, setIsBooted] = useState(false);
  const [roleText, setRoleText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect
  useEffect(() => {
    if (!isBooted) return;

    const currentFullText = TYPING_ROLES[roleIndex];
    let speed = isDeleting ? 25 : 75;

    if (!isDeleting && roleText === currentFullText) {
      speed = 1800;
      setIsDeleting(true);
    } else if (isDeleting && roleText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % TYPING_ROLES.length);
      speed = 400;
    }

    const timer = setTimeout(() => {
      setRoleText((prev) => {
        if (isDeleting) {
          return currentFullText.substring(0, prev.length - 1);
        } else {
          return currentFullText.substring(0, prev.length + 1);
        }
      });
    }, speed);

    return () => clearTimeout(timer);
  }, [roleText, isDeleting, roleIndex, isBooted]);

  return (
    <main className="relative min-h-screen text-gray-300 font-hind select-none overflow-x-hidden bg-[#030712]">
      {/* Background dot grid */}
      <div className="fixed inset-0 dot-grid pointer-events-none z-0 opacity-40" />

      <AnimatePresence mode="wait">
        {!isBooted ? (
          <BootSequence key="boot" onComplete={() => setIsBooted(true)} />
        ) : (
          <motion.div
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 w-full"
          >
            {/* Interactive Particle Background */}
            <InteractiveBackground />

            {/* Pipeline Visualizer (Lateral Navigation) */}
            <PipelineVisualizer />

            {/* Landing Hero Section */}
            <section
              id="hero"
              className="min-h-screen flex flex-col justify-center items-center relative px-4 text-center overflow-hidden"
            >
              {/* Telemetry info */}
              <div className="absolute top-8 left-8 hidden md:flex items-center gap-4 text-xs font-mono text-slate-500">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
                  <span>PLATFORM_ONLINE</span>
                </div>
                <span>NODE_ID: YP_020BED28</span>
              </div>

              <div className="absolute top-8 right-8 hidden md:flex items-center gap-2 text-xs font-mono text-slate-500">
                <span>INGESTION_RATE: 2.4 GB/s</span>
              </div>

              {/* Main Content */}
              <div className="max-w-3xl w-full z-10 space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="flex justify-center"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/5 border border-gold/15 text-[10px] font-mono text-gold text-glow-gold shadow-[0_0_10px_rgba(212,175,55,0.05)]">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>ETL PIPELINE RUNNING</span>
                  </div>
                </motion.div>

                {/* Developer Name */}
                <motion.h1
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-4xl md:text-7xl font-archivo tracking-tight text-white font-normal uppercase"
                >
                  <span className="bg-gradient-to-b from-white via-slate-100 to-gold bg-clip-text text-transparent">
                    Yatendra Pratap
                  </span>
                </motion.h1>

                {/* Roles / Typewriter */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="h-8 text-base md:text-xl font-mono text-gold font-bold uppercase tracking-wider"
                >
                  <span>{roleText}</span>
                  <span className="text-gold cursor-blink font-bold ml-1">|</span>
                </motion.div>

                {/* Subtitle */}
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="max-w-lg mx-auto text-xs text-slate-400 font-hind leading-relaxed font-light"
                >
                  Architecting and maintaining cloud data pipelines, scaling distributed Spark workloads, and optimizing transactional storage systems.
                </motion.p>

                {/* Scroll Down Indicator */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="pt-10 flex flex-col items-center gap-3.5 cursor-pointer"
                  onClick={() => {
                    document.getElementById("ingestion")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <span className="text-[9px] font-mono tracking-widest text-gold animate-pulse uppercase">
                    Initialize Stream Flow
                  </span>
                  <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="w-9 h-9 rounded-full border border-slate-800 flex items-center justify-center text-gold bg-slate-950/40 hover:border-gold hover:bg-gold/5 transition-colors shadow-md"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </motion.div>
                </motion.div>
              </div>
            </section>

            {/* Unified Pipeline Flow */}
            <PipelineFlow />

            {/* Footer */}
            <footer className="py-10 border-t border-slate-900 bg-[#030712] relative font-mono text-[9px] text-slate-500 text-center z-10 px-4">
              <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                <div>&copy; {new Date().getFullYear()} Yatendra Pratap. Data stream pipeline committed.</div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
                    <span>Azure Cloud Core</span>
                  </span>
                  <span>Spark v3.5.0</span>
                </div>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
