"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  ArrowDownToLine, 
  Sparkles, 
  Shuffle, 
  PlayCircle, 
  FolderGit2, 
  BarChart3, 
  Activity, 
  Terminal 
} from "lucide-react";

interface Stage {
  id: string;
  name: string;
  shortName: string;
  icon: any;
}

const STAGES: Stage[] = [
  { id: "ingestion", name: "Data Ingestion", shortName: "Ingest", icon: ArrowDownToLine },
  { id: "cleaning", name: "Data Cleaning", shortName: "Clean", icon: Sparkles },
  { id: "transformation", name: "Transformation Engine", shortName: "Transform", icon: Shuffle },
  { id: "execution", name: "Pipeline Execution", shortName: "Execute", icon: PlayCircle },
  { id: "datalake", name: "Data Lake", shortName: "Lake", icon: FolderGit2 },
  { id: "analytics", name: "Analytics Layer", shortName: "Analytics", icon: BarChart3 },
  { id: "monitoring", name: "Live Monitoring", shortName: "Monitor", icon: Activity },
  { id: "terminal", name: "Contact Terminal", shortName: "Terminal", icon: Terminal },
];

export default function PipelineVisualizer() {
  const [activeStage, setActiveStage] = useState<string>("ingestion");

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-45% 0px -45% 0px",
      threshold: 0.1,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveStage(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    STAGES.forEach((stage) => {
      const el = document.getElementById(stage.id);
      if (el) observer.observe(el);
    });

    return () => {
      STAGES.forEach((stage) => {
        const el = document.getElementById(stage.id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Desktop Vertical Tracker (Left floating) */}
      <div className="hidden xl:flex fixed left-10 top-1/2 -translate-y-1/2 flex-col items-center z-40 font-mono">
        {/* Connection line */}
        <div className="absolute top-6 bottom-6 w-[1.5px] bg-slate-800 overflow-hidden">
          <motion.div
            className="w-full h-24 bg-gradient-to-b from-transparent via-gold to-transparent absolute top-0"
            animate={{ y: ["0%", "400%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
        </div>

        {/* Nodes */}
        <div className="flex flex-col gap-8 relative">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = activeStage === stage.id;

            return (
              <div
                key={stage.id}
                className="flex items-center group relative cursor-pointer"
                onClick={() => handleScrollTo(stage.id)}
              >
                {/* Node circle */}
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all duration-300 z-10 ${
                    isActive
                      ? "bg-[#0b0f19] border-gold text-gold shadow-[0_0_10px_rgba(212,175,55,0.2)] scale-105"
                      : "bg-[#030712] border-slate-850 text-slate-500 hover:border-gold/30 hover:text-gold"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>

                {/* Hover/Active label */}
                <div
                  className={`absolute left-12 whitespace-nowrap text-[9px] font-archivo uppercase tracking-wider transition-all duration-300 ${
                    isActive 
                      ? "opacity-100 translate-x-0 text-gold font-bold text-glow-gold" 
                      : "opacity-0 -translate-x-2 group-hover:opacity-50 group-hover:translate-x-0 text-slate-400"
                  }`}
                >
                  <span className="text-slate-600 mr-1">0{idx + 1}.</span>
                  {stage.name}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile/Tablet Horizontal Bottom Tracker (Sticky) */}
      <div className="xl:hidden fixed bottom-0 left-0 right-0 h-14 bg-[#030712]/95 border-t border-slate-900 backdrop-blur-md z-40 flex items-center justify-around px-2 font-mono">
        {STAGES.map((stage) => {
          const Icon = stage.icon;
          const isActive = activeStage === stage.id;

          return (
            <button
              key={stage.id}
              className={`flex flex-col items-center justify-center flex-1 h-full gap-0.5 transition-colors relative ${
                isActive ? "text-gold" : "text-slate-500 hover:text-slate-300"
              }`}
              onClick={() => handleScrollTo(stage.id)}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[8px] tracking-wide uppercase truncate max-w-[50px]">
                {stage.shortName}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="w-5 h-[1.5px] bg-gold absolute top-0"
                />
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}
