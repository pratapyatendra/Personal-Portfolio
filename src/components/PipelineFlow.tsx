"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowDownToLine, 
  Sparkles, 
  Shuffle, 
  PlayCircle, 
  FolderGit2, 
  BarChart3, 
  Activity, 
  Terminal,
  Database,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Briefcase,
  Mail,
  FileDown,
  Cpu,
  Server,
  Play,
  RotateCcw,
  Loader2,
  Code2
} from "lucide-react";

// Inline brand SVGs for gold theme matching
const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface StageData {
  id: string;
  stageNum: string;
  title: string;
  operation: string;
  actionText: string;
  code: string;
  icon: any;
}

const STAGES: StageData[] = [
  { id: "ingestion", stageNum: "STAGE 01", title: "Data Ingestion", operation: "spark.read.jdbc()", actionText: "Ingest Candidate", code: `df_raw = spark.read.format("jdbc") \\\n  .option("url", "jdbc:oracle:thin:@prod_dw") \\\n  .load("candidate_metadata")`, icon: ArrowDownToLine },
  { id: "cleaning", stageNum: "STAGE 02", title: "Data Cleaning", operation: "df.filter()", actionText: "Verify Education", code: `df_clean = df_raw \\\n  .filter(col("cgpa") >= 7.0) \\\n  .dropDuplicates(["degree"]) \\\n  .fillna("N/A")`, icon: Sparkles },
  { id: "transformation", stageNum: "STAGE 03", title: "Transformation", operation: "df.groupBy()", actionText: "Map Skills Schemas", code: `df_transform = df_clean \\\n  .select("skills", "experience") \\\n  .withColumn("layer", lit("gold")) \\\n  .groupBy("skill_category")`, icon: Shuffle },
  { id: "execution", stageNum: "STAGE 04", title: "Job Execution", operation: "df.join()", actionText: "Execute Job Sync", code: `df_execute = df_transform \\\n  .join(df_timeline, "company_id") \\\n  .orderBy(desc("start_date"))`, icon: PlayCircle },
  { id: "datalake", stageNum: "STAGE 05", title: "Data Lake Load", operation: "df.write.save()", actionText: "Commit ADLS Gold", code: `df_execute.write.format("delta") \\\n  .mode("overwrite") \\\n  .partitionBy("layer") \\\n  .save("adls://gold/projects")`, icon: FolderGit2 },
  { id: "analytics", stageNum: "STAGE 06", title: "Analytics BI", operation: "spark.sql()", actionText: "Aggregate Metrics", code: `SELECT count(pipelines) AS built, \\\n       sum(throughput_tb) AS volume \\\nFROM delta_gold_metrics`, icon: BarChart3 },
  { id: "monitoring", stageNum: "STAGE 07", title: "Live Monitor", operation: "cluster.monitor()", actionText: "Check Telemetry", code: `def monitor_health(): \\\n  return { \\\n    "cpu": cluster.get_cpu(), \\\n    "ram": cluster.get_ram() \\\n  }`, icon: Activity },
  { id: "terminal", stageNum: "STAGE 08", title: "Target Sink", operation: "sink.commit()", actionText: "Publish Channels", code: `sink.commit(candidate_details) \\\n  .addMail("yatendrapratap051@gmail.com") \\\n  .addLinkedin("yatendra-pratap") \\\n  .commit()`, icon: Terminal },
];

export default function PipelineFlow() {
  const [activeStageCount, setActiveStageCount] = useState<number>(1);
  const [executingIndex, setExecutingIndex] = useState<number | null>(null);
  const [telemetry, setTelemetry] = useState({ cpu: 48, memory: 71, latency: 118 });

  // Fluctuate telemetry values slightly
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry((prev) => ({
        cpu: Math.min(85, Math.max(30, Math.floor(prev.cpu + (Math.random() - 0.5) * 6))),
        memory: Math.min(80, Math.max(60, Math.floor(prev.memory + (Math.random() - 0.5) * 2))),
        latency: Math.min(150, Math.max(90, Math.floor(prev.latency + (Math.random() - 0.5) * 8))),
      }));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const runStage = (index: number) => {
    if (executingIndex !== null) return;
    setExecutingIndex(index);
    
    // Simulate compilation job runtime (900ms)
    setTimeout(() => {
      setExecutingIndex(null);
      const nextCount = index + 2;
      setActiveStageCount(nextCount);
      
      // Auto smooth-scroll to the next unlocked element
      setTimeout(() => {
        if (index < STAGES.length - 1) {
          const nextStageId = STAGES[index + 1].id;
          const nextEl = document.getElementById(nextStageId);
          if (nextEl) {
            nextEl.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
      }, 200);
    }, 900);
  };

  const resetPipeline = () => {
    setActiveStageCount(1);
    setExecutingIndex(null);
    const firstEl = document.getElementById(STAGES[0].id);
    if (firstEl) {
      firstEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="max-w-5xl w-full mx-auto px-4 md:px-8 relative z-10 py-12">
      
      {/* Left-Aligned Timeline/Pipeline Backbone Line */}
      <div className="absolute left-[38px] top-0 bottom-0 w-[1.5px] bg-slate-800 pointer-events-none hidden md:block">
        <motion.div
          className="w-full h-44 bg-gradient-to-b from-transparent via-gold to-transparent absolute top-0"
          animate={{ y: ["0%", "500%"] }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="space-y-16 relative">
        {STAGES.map((stage, index) => {
          const StageIcon = stage.icon;
          
          // Stage States
          const isUnlocked = index < activeStageCount;
          const isExecuting = executingIndex === index;
          const isCompleted = index < activeStageCount - 1;
          const isActive = index === activeStageCount - 1;

          return (
            <div
              key={stage.id}
              id={stage.id}
              className={`relative pl-0 md:pl-16 transition-all duration-500 ${
                isUnlocked ? "opacity-100" : "opacity-25 pointer-events-none filter blur-[1.5px]"
              }`}
            >
              {/* Node Indicator on Left Margin (glowing gold) */}
              <div className="absolute left-[22px] top-4 hidden md:flex items-center justify-center z-10">
                <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                  isCompleted
                    ? "bg-emerald-600 border-emerald-500 text-white shadow-md"
                    : isActive
                    ? "bg-gold border-gold-light text-black shadow-[0_0_15px_rgba(212,175,55,0.4)] animate-pulse"
                    : "bg-slate-900 border-slate-700 text-slate-500"
                }`}>
                  {isExecuting ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <StageIcon className="w-3.5 h-3.5" />
                  )}
                </div>

                {/* Floating stage label */}
                <span className="absolute -top-6 text-[8px] font-archivo text-slate-500 whitespace-nowrap text-left left-0">
                  {stage.stageNum}
                </span>
              </div>

              {/* BENTO-GRID LAYOUT */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Bento Card 1: Main Content payload */}
                <div className={`md:col-span-2 bento-card p-5 ${
                  isActive ? "bento-card-active" : isCompleted ? "bento-card-completed" : ""
                }`}>
                  <div className="border-b border-slate-800 pb-2.5 mb-4 flex justify-between items-center">
                    <h3 className="text-xs font-archivo text-white uppercase tracking-wider text-glow-gold flex items-center gap-2">
                      <StageIcon className="w-3.5 h-3.5 text-gold" />
                      {stage.title}
                    </h3>
                    {isCompleted && (
                      <span className="text-[8px] font-archivo font-bold text-emerald-400 bg-emerald-950/40 px-1.5 py-0.2 rounded border border-emerald-900">
                        COMPILED_SUCCESS
                      </span>
                    )}
                  </div>

                  {/* Dynamic Stage Details */}

                  {/* STAGE 1: Ingestion */}
                  {stage.id === "ingestion" && (
                    <div className="space-y-3 text-xs text-gray-300 font-hind">
                      <div>
                        <div className="font-archivo text-sm text-white">Yatendra Pratap</div>
                        <div className="font-archivo text-[9px] text-gold uppercase mt-0.5 tracking-wider">
                          Data Engineer & PL/SQL Developer
                        </div>
                      </div>
                      <p className="leading-relaxed text-[11px] text-gray-400 font-light">
                        Specialist in architecting end-to-end ETL pipelines, optimizing Oracle database procedures, and designing Azure Data Lakehouse architectures utilizing Databricks and PySpark.
                      </p>
                      <div className="flex flex-wrap gap-1.5 font-mono pt-1 text-[9px]">
                        {["Experience: 2.5 Yrs", "Location: India", "Phone: +91 8527269305"].map(info => (
                          <span key={info} className="bg-slate-900 border border-slate-800 text-gray-400 px-2 py-0.5 rounded-md">
                            {info}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* STAGE 2: Cleaning */}
                  {stage.id === "cleaning" && (
                    <div className="space-y-2.5 text-xs">
                      <div className="flex items-center justify-between bg-slate-950/40 p-3 rounded-lg border border-slate-800">
                        <div>
                          <div className="font-archivo text-[11px] text-white">M.C.A (Master of Computer Application)</div>
                          <div className="text-[9px] text-gray-500 font-hind">Dr. A.P.J Abdul Kalam Technical University &bull; 10/2022 - 05/2024</div>
                        </div>
                        <span className="text-[9px] font-archivo bg-gold/10 border border-gold/25 text-gold px-2 py-0.5 rounded uppercase">
                          8.01 CGPA
                        </span>
                      </div>
                      <div className="flex items-center justify-between bg-slate-950/40 p-3 rounded-lg border border-slate-800">
                        <div>
                          <div className="font-archivo text-[11px] text-white">B.C.A (Bachelor of Computer Application)</div>
                          <div className="text-[9px] text-gray-500 font-hind">Chaudhary Charan Singh University, Meerut &bull; 09/2019 - 06/2022</div>
                        </div>
                        <span className="text-[9px] font-archivo bg-gold/10 border border-gold/25 text-gold px-2 py-0.5 rounded uppercase">
                          7.50 CGPA
                        </span>
                      </div>
                    </div>
                  )}

                  {/* STAGE 3: Transformation */}
                  {stage.id === "transformation" && (
                    <div className="space-y-2.5 text-[10px] text-gray-400 font-hind">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <div className="font-archivo text-white text-[9px] mb-1.5 uppercase tracking-wider text-slate-500">Cloud & Orchestration</div>
                          <div className="flex flex-wrap gap-1">
                            {["Microsoft Azure", "Azure Data Factory", "Azure Databricks", "ADLS Storage", "ADF Triggers", "Databricks Jobs"].map(s => (
                              <span key={s} className="bg-slate-900 border border-slate-800 text-gray-300 px-1.5 py-0.2 rounded-md">{s}</span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <div className="font-archivo text-white text-[9px] mb-1.5 uppercase tracking-wider text-slate-500">Big Data & Query</div>
                          <div className="flex flex-wrap gap-1">
                            {["PySpark", "Spark SQL", "Apache Spark", "Databricks SQL", "Python", "SQL", "PL/SQL"].map(s => (
                              <span key={s} className="bg-slate-900 border border-slate-800 text-gray-300 px-1.5 py-0.2 rounded-md">{s}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <div className="font-archivo text-white text-[9px] mb-1.5 uppercase tracking-wider text-slate-500">PL/SQL Development</div>
                          <div className="flex flex-wrap gap-1">
                            {["Stored Procedures", "Packages", "Triggers", "Query Tuning", "Performance Tuning"].map(s => (
                              <span key={s} className="bg-slate-900 border border-slate-800 text-gray-300 px-1.5 py-0.2 rounded-md">{s}</span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <div className="font-archivo text-white text-[9px] mb-1.5 uppercase tracking-wider text-slate-500">Storage & BI</div>
                          <div className="flex flex-wrap gap-1">
                            {["Delta Lake", "Parquet", "Power BI", "Data Modeling", "Git", "GitHub"].map(s => (
                              <span key={s} className="bg-slate-900 border border-slate-800 text-gray-300 px-1.5 py-0.2 rounded-md">{s}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STAGE 4: Job Execution */}
                  {stage.id === "execution" && (
                    <div className="space-y-3.5 text-xs font-hind max-h-56 overflow-y-auto pr-1 scrollbar-none">
                      <div className="border-l border-gold/20 pl-3 relative space-y-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                          <span className="font-archivo text-[10px] text-white uppercase tracking-wider">iONE IT Solutions Pvt. Ltd</span>
                          <span className="text-[8px] text-gray-500 font-mono">15/07/2024 - Present</span>
                        </div>
                        <div className="text-[9px] text-gold font-archivo uppercase">CAG / BHEL / Bilt Graphic</div>
                        <p className="text-[10px] text-gray-400 font-light leading-relaxed">
                          Authored complex PL/SQL packages, dynamic triggers, and optimized SQL procedures. Enhanced ETL data migration and built Power BI dashboards. Developed Oracle APEX modules with ORDS REST APIs.
                        </p>
                      </div>

                      <div className="border-l border-gold/20 pl-3 relative space-y-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                          <span className="font-archivo text-[10px] text-white uppercase tracking-wider">Dataminerz Innovative</span>
                          <span className="text-[8px] text-gray-500 font-mono">02/02/2024 - 07/2024</span>
                        </div>
                        <div className="text-[9px] text-gold font-archivo uppercase">Warehouse & Rental Analytics</div>
                        <p className="text-[10px] text-gray-400 font-light leading-relaxed">
                          Ingested data from APIs to ADLS Gen2 using Azure Data Factory. Built PySpark/Spark SQL transformations in Azure Databricks using Medallion Architecture (Bronze/Silver/Gold) for Power BI.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* STAGE 5: Data Lake */}
                  {stage.id === "datalake" && (
                    <div className="space-y-2.5 text-xs max-h-56 overflow-y-auto pr-1 scrollbar-none font-hind">
                      {[
                        { name: "Warehouse & Rental Analytics", desc: "Azure ADF data pipelines ingesting APIs to ADLS Gen2, Spark/PySpark Medallion layout validation." },
                        { name: "CAG – Oracle PL/SQL ETL", desc: "Oracle DB and CSV extraction to target schemas using optimized procedures, indexing, and Power BI dashboards." },
                        { name: "Bilt Graphic APEX Modules", desc: "Oracle APEX barcode scanning inventory dashboard, ORDS REST API endpoints, and PL/SQL transaction syncs." }
                      ].map((proj) => (
                        <div key={proj.name} className="p-2.5 bg-slate-950/40 border border-slate-800 rounded-lg hover:border-gold/30 transition-colors">
                          <div className="font-archivo text-[9px] text-white tracking-wider uppercase">{proj.name}</div>
                          <p className="text-[9px] text-gray-400 font-hind mt-1 font-light leading-normal">{proj.desc}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* STAGE 6: Analytics */}
                  {stage.id === "analytics" && (
                    <div className="space-y-3">
                      {/* Small inline SVG graph */}
                      <div className="h-20 w-full relative overflow-hidden bg-slate-950/40 border border-slate-800 rounded-lg p-2">
                        <svg className="w-full h-full" viewBox="0 0 500 100" preserveAspectRatio="none">
                          <path d="M 0 100 Q 100 80, 200 60 T 400 30 L 500 20 L 500 100 Z" fill="rgba(212, 175, 55, 0.03)" />
                          <path d="M 0 100 Q 100 80, 200 60 T 400 30 L 500 20" fill="none" stroke="#d4af37" strokeWidth="1.5" />
                        </svg>
                        <span className="absolute bottom-1 right-2 text-[8px] text-gray-500 font-mono">Volume Growth: 43.2 TB</span>
                      </div>
                    </div>
                  )}

                  {/* STAGE 7: Monitoring */}
                  {stage.id === "monitoring" && (
                    <div className="space-y-2.5 text-xs text-gray-400 font-hind">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="flex items-center gap-1.5 uppercase font-archivo text-slate-500"><Cpu className="w-3.5 h-3.5 text-gold" /> CPU Util</span>
                        <span className="font-mono text-white">{telemetry.cpu}%</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="flex items-center gap-1.5 uppercase font-archivo text-slate-500"><Server className="w-3.5 h-3.5 text-gold" /> RAM Consumed</span>
                        <span className="font-mono text-white">{telemetry.memory}%</span>
                      </div>
                    </div>
                  )}

                  {/* STAGE 8: Target Sink */}
                  {stage.id === "terminal" && (
                    <div className="grid grid-cols-2 gap-2 text-center text-[9px] font-mono">
                      <a href="mailto:yatendrapratap051@gmail.com" className="p-2.5 bg-slate-950/40 border border-slate-800 rounded-lg hover:border-gold/40 flex items-center justify-center gap-1.5 text-gray-300 hover:text-white transition-colors">
                        <Mail className="w-3.5 h-3.5 text-gold" />
                        <span>Email</span>
                      </a>
                      <a href="https://www.linkedin.com/in/yatendra-pratap/" target="_blank" rel="noreferrer" className="p-2.5 bg-slate-950/40 border border-slate-800 rounded-lg hover:border-gold/40 flex items-center justify-center gap-1.5 text-gray-300 hover:text-white transition-colors">
                        <LinkedinIcon className="w-3.5 h-3.5 text-gold" />
                        <span>LinkedIn</span>
                      </a>
                      <a href="https://github.com/yatendrapratap" target="_blank" rel="noreferrer" className="p-2.5 bg-slate-950/40 border border-slate-800 rounded-lg hover:border-gold/40 flex items-center justify-center gap-1.5 text-gray-300 hover:text-white transition-colors">
                        <GithubIcon className="w-3.5 h-3.5 text-gold" />
                        <span>GitHub</span>
                      </a>
                      <a href="https://leetcode.com/yatendrapratap051" target="_blank" rel="noreferrer" className="p-2.5 bg-slate-950/40 border border-slate-800 rounded-lg hover:border-gold/40 flex items-center justify-center gap-1.5 text-gray-300 hover:text-white transition-colors">
                        <Code2 className="w-3.5 h-3.5 text-gold" />
                        <span>LeetCode</span>
                      </a>
                    </div>
                  )}

                </div>

                {/* Bento Card 2: PySpark / Database Code Widget */}
                <div className={`bento-card p-4 flex flex-col justify-between ${
                  isActive ? "bento-card-active" : isCompleted ? "bento-card-completed" : ""
                }`}>
                  <div className="text-gray-500 uppercase text-[8px] font-archivo border-b border-slate-850 pb-1.5 mb-2.5 font-bold flex items-center justify-between">
                    <span className="flex items-center gap-1.5"><Code2 className="w-3 h-3 text-gold" /> CODE</span>
                    <span>PYTHON_SPARK</span>
                  </div>
                  <pre className="whitespace-pre-wrap leading-relaxed text-left text-[9px] text-cyan-400 font-mono grow flex items-center">
                    {stage.code}
                  </pre>
                </div>

                {/* Bento Card 3: Metrics / Operations Status & Controls */}
                <div className={`bento-card p-4 flex flex-col justify-between ${
                  isActive ? "bento-card-active" : isCompleted ? "bento-card-completed" : ""
                }`}>
                  <div>
                    <div className="text-gray-500 uppercase text-[8px] font-archivo border-b border-slate-850 pb-1.5 mb-3 font-bold">
                      Telemetry Status
                    </div>
                    
                    <div className="space-y-2 text-[10px]">
                      <div className="flex justify-between items-center text-slate-500">
                        <span>STAGE STATE:</span>
                        <span className={`font-bold ${
                          isCompleted ? "text-emerald-400" : isActive ? "text-gold" : "text-slate-650"
                        }`}>
                          {isCompleted ? "VALIDATED" : isActive ? "WAITING..." : "LOCKED"}
                        </span>
                      </div>

                      {stage.id === "ingestion" && (
                        <div className="flex justify-between items-center text-slate-500">
                          <span>INGEST RATE:</span>
                          <span className="text-white font-mono">2.4 GB/s</span>
                        </div>
                      )}
                      
                      {stage.id === "cleaning" && (
                        <div className="flex justify-between items-center text-slate-500">
                          <span>SLA SUCCESS:</span>
                          <span className="text-white font-mono">100.0%</span>
                        </div>
                      )}

                      {stage.id === "transformation" && (
                        <div className="flex justify-between items-center text-slate-500">
                          <span>PARTITIONS:</span>
                          <span className="text-white font-mono">64 slots</span>
                        </div>
                      )}

                      {stage.id === "execution" && (
                        <div className="flex justify-between items-center text-slate-500">
                          <span>SHUFFLE READ:</span>
                          <span className="text-white font-mono">4.1 MB</span>
                        </div>
                      )}

                      {stage.id === "datalake" && (
                        <div className="flex justify-between items-center text-slate-500">
                          <span>FORMAT:</span>
                          <span className="text-white font-mono">Delta Lake</span>
                        </div>
                      )}

                      {stage.id === "analytics" && (
                        <div className="space-y-1 mt-1 text-[10px]">
                          <div className="flex justify-between items-center text-slate-500">
                            <span>BUILT:</span>
                            <span className="text-white font-mono">50+</span>
                          </div>
                          <div className="flex justify-between items-center text-slate-500">
                            <span>RUNS:</span>
                            <span className="text-white font-mono">250K+</span>
                          </div>
                        </div>
                      )}

                      {stage.id === "monitoring" && (
                        <div className="flex justify-between items-center text-slate-500">
                          <span>LATENCY:</span>
                          <span className="text-gold font-mono">{telemetry.latency} ms</span>
                        </div>
                      )}

                      {stage.id === "terminal" && (
                        <div className="flex justify-between items-center text-slate-500">
                          <span>SINK STATE:</span>
                          <span className="text-white font-mono">READY</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Click trigger action block */}
                  <div className="pt-4 mt-2 border-t border-slate-850">
                    {isActive ? (
                      <button
                        onClick={() => runStage(index)}
                        disabled={isExecuting}
                        className="w-full px-3 py-2 bg-gold hover:bg-gold-light disabled:bg-slate-900 text-black font-archivo text-[9px] font-bold tracking-wider rounded border border-gold-light/40 flex items-center justify-center gap-1.5 cursor-pointer transition-colors shadow-md"
                      >
                        {isExecuting ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            COMPILING...
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-black" />
                            {stage.actionText.toUpperCase()}
                          </>
                        )}
                      </button>
                    ) : isCompleted ? (
                      <div className="text-[9px] text-emerald-400 bg-emerald-950/20 border border-emerald-900/50 py-1.5 px-2 rounded-md text-center flex items-center justify-center gap-1 font-mono uppercase">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Stage Passed
                      </div>
                    ) : (
                      <div className="text-[9px] text-slate-600 bg-slate-900/10 border border-slate-800 py-1.5 px-2 rounded-md text-center font-mono uppercase">
                        Pending compile
                      </div>
                    )}
                  </div>
                </div>

              </div>

            </div>
          );
        })}
      </div>

      {/* Completion Banner & Reset Button */}
      {activeStageCount > STAGES.length && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-16 p-6 bg-[#0b0f19] border border-emerald-600/35 rounded-xl text-center max-w-xl mx-auto shadow-xl"
        >
          <div className="flex justify-center mb-3">
            <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-lg">
              <ShieldCheck className="w-6 h-6 animate-bounce" />
            </div>
          </div>
          <h3 className="text-sm font-archivo text-white uppercase tracking-widest text-glow-gold">
            Pipeline Execution Completed Successfully!
          </h3>
          <p className="text-[11px] text-gray-400 mt-2 font-hind leading-relaxed font-light">
            Data quality checks validated, transformations mapped, gold-zone directories partition-loaded, and BI analytics telemetry aggregated. SLA: 100% success rate.
          </p>

          <button
            onClick={resetPipeline}
            className="mt-5 px-4 py-2 bg-gold hover:bg-gold-light text-black font-archivo text-[9px] font-bold tracking-wider rounded-lg flex items-center gap-1.5 mx-auto cursor-pointer transition-colors border border-gold-light/20"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            RESET & RUN ETL JOB AGAIN
          </button>
        </motion.div>
      )}

    </div>
  );
}
