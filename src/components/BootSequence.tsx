"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Cpu } from "lucide-react";

interface BootSequenceProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  "Initializing Azure Data Platform connections...",
  "Loading Data Lake Storage Gen2 (ADLS) configuration...",
  "Data Lake containers detected: [raw, clean, gold]",
  "Establishing Spark Session (AppName: YatendraPratap_ETL)...",
  "Spark context established. ID: spark-session-020bed28",
  "Connecting Oracle PL/SQL databases via JDBC...",
  "Oracle connection verified. Found schemas: [DW_PROD]",
  "Running data cleansing and duplicate validation scripts...",
  "Schema validation: PASS. Integrity constraints: 100% verified.",
  "Loading portfolio data... [SUCCESS]",
];

export default function BootSequence({ onComplete }: BootSequenceProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [stage, setStage] = useState<"booting" | "fadeout">("booting");

  useEffect(() => {
    if (currentIndex < BOOT_LOGS.length) {
      const timer = setTimeout(() => {
        const timestamp = new Date().toLocaleTimeString();
        setLogs((prev) => [...prev, `[${timestamp}] [INFO] ${BOOT_LOGS[currentIndex]}`]);
        setCurrentIndex((prev) => prev + 1);
      }, 70); // Fast print speed
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        setStage("fadeout");
        const exitTimer = setTimeout(() => {
          onComplete();
        }, 500);
        return () => clearTimeout(exitTimer);
      }, 400); // Small pause at the end
      return () => clearTimeout(timer);
    }
  }, [currentIndex]);

  return (
    <AnimatePresence>
      {stage !== "fadeout" && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#030712] text-slate-355 font-mono px-4"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="absolute inset-0 dot-grid opacity-35 pointer-events-none" />

          <div className="w-full max-w-2xl border border-slate-800 bg-[#0b0f19] p-6 rounded-xl shadow-2xl relative">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4 text-[10px]">
              <div className="flex items-center gap-2 text-gold font-archivo tracking-wider">
                <Terminal className="w-4 h-4" />
                <span>YATENDRA_ETL_BOOT_INITIALIZER</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-500">
                <Cpu className="w-3.5 h-3.5 animate-spin text-gold" />
                <span>SPARK: ACTIVE</span>
              </div>
            </div>

            {/* Terminal Body */}
            <div className="h-56 overflow-y-auto text-[10px] md:text-xs space-y-1.5 scrollbar-none pr-1">
              {logs.map((log, index) => {
                const isSuccess = log.includes("[SUCCESS]");
                return (
                  <div
                    key={index}
                    className={`leading-relaxed border-l-2 pl-2 ${
                      isSuccess
                        ? "border-emerald-500 text-emerald-400 font-bold"
                        : "border-slate-800 text-slate-400"
                    }`}
                  >
                    {log}
                  </div>
                );
              })}
            </div>

            {/* Ingestion load line */}
            <div className="mt-4 h-1 w-full bg-slate-900 rounded overflow-hidden">
              <motion.div
                className="h-full bg-gold"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, ease: "linear" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
