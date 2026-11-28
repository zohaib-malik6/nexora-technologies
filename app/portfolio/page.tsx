"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  Globe,
  Smartphone,
  Cpu,
  Code2,
  CheckCircle2,
  TrendingUp,
  Layers,
  Activity,
  ChevronRight,
} from "lucide-react";

type Category = "All" | "Web" | "Mobile" | "AI" | "Custom Software";

interface Project {
  num: string;
  id: string;
  title: string;
  client: string;
  category: Exclude<Category, "All">;
  year: string;
  metric: string;
  metricLabel: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  tech: string[];
  gradient: string;
  icon: React.ElementType;
}

const categories: Category[] = [
  "All",
  "Web",
  "Mobile",
  "AI",
  "Custom Software",
];

const projects: Project[] = [
  {
    num: "01",
    id: "finpulse-saas",
    title: "FinPulse Analytics Cloud",
    client: "FinPulse Global",
    category: "Web",
    year: "2026",
    metric: "3.4x",
    metricLabel: "Faster Reporting",
    summary:
      "Enterprise-grade real-time financial intelligence dashboard processing 2M+ daily transactions with sub-second query speeds.",
    challenge:
      "Legacy reporting tools took over 40 seconds to load multi-region ledgers, causing delays for executive finance teams.",
    solution:
      "Engineered a Next.js + Edge-cached analytics engine backed by optimized PostgreSQL materialized views and WebSocket live streams.",
    results: [
      "Reduced dashboard load times from 42s to under 600ms",
      "99.99% uptime across 14 global regions",
      "Adopted by 18,000+ daily active enterprise analysts",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis"],
    gradient: "from-[#3B82F6] to-[#38BDF8]",
    icon: Globe,
  },
  {
    num: "02",
    id: "shopease-commerce",
    title: "Velora Commerce Mobile",
    client: "Velora Retail",
    category: "Mobile",
    year: "2026",
    metric: "+185%",
    metricLabel: "Mobile Conversions",
    summary:
      "Ultra-fluid 120Hz cross-platform shopping app with instant biometric checkout, real-time inventory sync, and smart recommendations.",
    challenge:
      "High cart abandonment on mobile web due to sluggish navigation and multi-step checkout friction.",
    solution:
      "Built a native-feeling Flutter application with BLoC state architecture, 144Hz-optimized animations, and one-tap checkout.",
    results: [
      "185% increase in mobile checkout completion rate",
      "4.9★ rating across iOS App Store and Google Play",
      "60% faster cold-start performance vs previous app",
    ],
    tech: ["Flutter", "Dart", "BLoC", "Firebase", "Stripe API"],
    gradient: "from-[#38BDF8] to-[#818CF8]",
    icon: Smartphone,
  },
  {
    num: "03",
    id: "agrivision-ai",
    title: "AgriVision Edge AI",
    client: "TerraGrow Labs",
    category: "AI",
    year: "2025",
    metric: "96.4%",
    metricLabel: "Diagnostic Accuracy",
    summary:
      "On-device computer vision system that detects crop diseases offline in real time using compressed TensorFlow Lite neural networks.",
    challenge:
      "Farmers in low-connectivity regions needed instant plant diagnostics without relying on cloud internet access.",
    solution:
      "Trained and quantized a lightweight vision model deployed directly inside a cross-platform mobile interface with offline treatment guides.",
    results: [
      "96.4% field-tested classification accuracy across 30+ plant classes",
      "Under 120ms inference latency completely offline",
      "Deployed to 45,000+ agricultural operators",
    ],
    tech: [
      "Python",
      "TensorFlow Lite",
      "Flutter",
      "FastAPI",
      "Computer Vision",
    ],
    gradient: "from-[#6366F1] to-[#38BDF8]",
    icon: Cpu,
  },
  {
    num: "04",
    id: "omnipost-engine",
    title: "OmniPublish Automation API",
    client: "MediaScale Corp",
    category: "Custom Software",
    year: "2026",
    metric: "50K+",
    metricLabel: "Automated Posts/Day",
    summary:
      "High-throughput multi-platform content distribution engine with strict CTA validation, retry queues, and unified analytics.",
    challenge:
      "Marketing teams wasted 20+ hours weekly manually formatting and publishing campaigns across disconnected social networks.",
    solution:
      "Architected an asynchronous Python FastAPI microservice with Pydantic validation, rate-limit handling, and automated webhook reporting.",
    results: [
      "Automated publishing across 6+ third-party platforms simultaneously",
      "Zero dropped payloads with resilient background retry workers",
      "Saved client teams over 1,200 operational hours per quarter",
    ],
    tech: ["Python", "FastAPI", "Pydantic", "Docker", "MongoDB"],
    gradient: "from-[#0EA5E9] to-[#2563EB]",
    icon: Code2,
  },
  {
    num: "05",
    id: "nexus-rag-agent",
    title: "NexaMind Enterprise Copilot",
    client: "Vanguard Logistics",
    category: "AI",
    year: "2026",
    metric: "-72%",
    metricLabel: "Support Ticket Load",
    summary:
      "Private RAG-powered AI assistant trained on 100,000+ internal SOPs and shipment records with role-based access control.",
    challenge:
      "Operations staff spent hours searching fragmented PDFs and spreadsheets to resolve customs and routing inquiries.",
    solution:
      "Built a secure vector-search pipeline with citation-backed LLM responses and instant ERP lookup integrations.",
    results: [
      "72% reduction in repetitive internal support escalations",
      "Sub-2-second verified answers with source citations",
      "100% private data residency with zero external model training",
    ],
    tech: ["Gemini API", "LangChain", "Vector DB", "Next.js", "Python"],
    gradient: "from-[#38BDF8] to-[#4F46E5]",
    icon: Cpu,
  },
  {
    num: "06",
    id: "cloudmart-admin",
    title: "OrbitOps Inventory Suite",
    client: "Orbit Distribution",
    category: "Web",
    year: "2025",
    metric: "99.98%",
    metricLabel: "Stock Sync Accuracy",
    summary:
      "Full-stack warehouse and multi-store product management platform with role-based admin controls and automated restock alerts.",
    challenge:
      "Disconnected spreadsheets caused frequent overselling and delayed supplier replenishment across 12 warehouses.",
    solution:
      "Developed a unified Next.js + MongoDB Atlas platform with real-time stock ledgers, barcode workflows, and automated supplier triggers.",
    results: [
      "Eliminated overselling incidents by 98% within 60 days",
      "Unified 12 regional warehouses into one live control panel",
      "Reduced order fulfillment cycle time by 41%",
    ],
    tech: ["Next.js", "Express", "MongoDB Atlas", "Tailwind CSS", "Vercel"],
    gradient: "from-[#2563EB] to-[#38BDF8]",
    icon: Globe,
  },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [activeId, setActiveId] = useState<string>(projects[0].id);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const activeProject =
    filteredProjects.find((p) => p.id === activeId) || filteredProjects[0];

  const ActiveIcon = activeProject.icon;

  const handleCategoryChange = (cat: Category) => {
    setActiveCategory(cat);
    const nextList =
      cat === "All" ? projects : projects.filter((p) => p.category === cat);
    if (nextList.length > 0) {
      setActiveId(nextList[0].id);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#101827] pt-24 pb-16 text-white">
      {/* Subtle Futuristic Grid + Ambient Glows */}
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(56, 189, 248, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.12) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="pointer-events-none absolute -top-16 left-1/2 h-[340px] w-[620px] -translate-x-1/2 rounded-full bg-[#3B82F6]/20 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Balanced Header + Filter Row */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#0B1120]/75 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#38BDF8]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>INTERACTIVE CASE STUDY ARCHIVE</span>
            </div>

            <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
              Products Built for{" "}
              <span className="text-gradient">Real-World Scale</span>
            </h1>
          </motion.div>

          {/* Compact Filter Pills */}
          <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-white/10 bg-[#0B1120]/80 p-1.5 backdrop-blur-xl">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    isActive ? "text-white" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolio-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#38BDF8] shadow-[0_0_16px_rgba(56,189,248,0.35)]"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split-Screen Command Deck */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Selectable Project Index */}
          <div className="space-y-2.5 lg:col-span-5">
            {filteredProjects.map((project) => {
              const isSelected = project.id === activeProject.id;
              const Icon = project.icon;

              return (
                <button
                  key={project.id}
                  onClick={() => setActiveId(project.id)}
                  className={`group relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-[#38BDF8]/60 bg-[#0B1120]/95 shadow-[0_0_28px_rgba(56,189,248,0.18)]"
                      : "border-white/10 bg-[#0B1120]/55 hover:border-white/25 hover:bg-[#0B1120]/80"
                  }`}
                >
                  {/* Active Left Glow Bar */}
                  {isSelected && (
                    <motion.span
                      layoutId="active-project-bar"
                      className={`absolute top-2 bottom-2 left-0 w-1 rounded-r-full bg-gradient-to-b ${project.gradient}`}
                    />
                  )}

                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all ${
                        isSelected
                          ? `bg-gradient-to-br ${project.gradient} text-white shadow-md shadow-[#3B82F6]/30`
                          : "bg-white/5 text-slate-400 group-hover:text-[#38BDF8]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold text-[#38BDF8]">
                          {project.num}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {project.category} • {project.year}
                        </span>
                      </div>
                      <h2
                        className={`mt-0.5 font-heading text-sm font-bold sm:text-base ${
                          isSelected
                            ? "text-white"
                            : "text-slate-200 group-hover:text-white"
                        }`}
                      >
                        {project.title}
                      </h2>
                    </div>
                  </div>

                  {/* Right Metric + Arrow */}
                  <div className="flex shrink-0 items-center gap-3">
                    <div className="text-right">
                      <p
                        className={`font-heading text-sm font-extrabold ${
                          isSelected ? "text-[#38BDF8]" : "text-slate-300"
                        }`}
                      >
                        {project.metric}
                      </p>
                      <p className="text-[10px] text-slate-500">
                        {project.client}
                      </p>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 transition-transform ${
                        isSelected
                          ? "translate-x-0.5 text-[#38BDF8]"
                          : "text-slate-600 group-hover:text-slate-300"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Live Interactive Case Study Viewport */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 12, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.99 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="glass-card relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-7"
              >
                {/* Top Gradient Hairline */}
                <div
                  className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${activeProject.gradient}`}
                />

                {/* Giant Watermark Number */}
                <span className="pointer-events-none absolute -top-4 right-5 select-none font-heading text-[110px] font-black leading-none text-white/[0.03]">
                  {activeProject.num}
                </span>

                <div className="relative z-10">
                  {/* Telemetry Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                      <span className="font-mono text-xs text-slate-400">
                        case-study://{activeProject.id}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8]/30 bg-[#3B82F6]/15 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#38BDF8]">
                      <Activity className="h-3 w-3" />
                      {activeProject.client} • {activeProject.year}
                    </span>
                  </div>

                  {/* Title + Hero Metric */}
                  <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${activeProject.gradient} text-white shadow-lg shadow-[#3B82F6]/30`}
                      >
                        <ActiveIcon className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
                          {activeProject.category}
                        </p>
                        <h2 className="font-heading text-2xl font-extrabold text-white">
                          {activeProject.title}
                        </h2>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl border border-[#38BDF8]/25 bg-[#0B1120]/80 px-4 py-2.5">
                      <TrendingUp className="h-5 w-5 text-[#38BDF8]" />
                      <div>
                        <p className="font-heading text-xl font-extrabold leading-none text-white">
                          {activeProject.metric}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#38BDF8]">
                          {activeProject.metricLabel}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {activeProject.summary}
                  </p>

                  {/* Challenge vs Solution Split */}
                  <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-[#0B1120]/70 p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        The Challenge
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {activeProject.challenge}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#38BDF8]/20 bg-[#0B1120]/70 p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#38BDF8]">
                        NEXORA Solution
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {activeProject.solution}
                      </p>
                    </div>
                  </div>

                  {/* Verified Impact List */}
                  <div className="mt-5">
                    <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Verified Production Impact
                    </p>
                    <ul className="space-y-2">
                      {activeProject.results.map((res) => (
                        <li
                          key={res}
                          className="flex items-center gap-2.5 text-xs text-slate-200 sm:text-sm"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                          <span>{res}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer: Tech Stack + Direct CTA */}
                <div className="relative z-10 mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Layers className="mr-1 h-3.5 w-3.5 text-[#38BDF8]" />
                    {activeProject.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-[#0B1120]/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="group inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#38BDF8] px-5 py-2 text-xs font-semibold text-white shadow-lg shadow-[#3B82F6]/30 transition-transform hover:scale-[1.03]"
                  >
                    Build Similar
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Balanced Horizontal CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mt-12 flex flex-col items-center justify-between gap-5 overflow-hidden rounded-3xl border border-[#38BDF8]/25 bg-gradient-to-r from-[#0B1120] via-[#13203B] to-[#0B1120] px-7 py-8 sm:flex-row sm:px-10"
        >
          <div className="pointer-events-none absolute -top-20 left-1/3 h-44 w-72 rounded-full bg-[#3B82F6]/20 blur-[80px]" />
          <div className="relative text-center sm:text-left">
            <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
              Want Your Product Featured Next?
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-slate-300">
              Partner with NEXORA to turn your vision into a category-leading
              digital product.
            </p>
          </div>
          <Link
            href="/contact"
            className="group relative inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#38BDF8] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#3B82F6]/30 transition-transform hover:scale-[1.03]"
          >
            Start Your Project
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
