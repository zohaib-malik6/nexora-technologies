"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Target,
  Eye,
  Compass,
  Cpu,
  ShieldCheck,
  Zap,
  Users,
  Globe2,
  ArrowRight,
  Code2,
  Activity,
  Layers,
} from "lucide-react";

const stats = [
  { value: "50+", label: "Products Shipped", accent: "text-[#38BDF8]" },
  { value: "99.9%", label: "System Uptime", accent: "text-white" },
  { value: "15+", label: "Global Industries", accent: "text-[#38BDF8]" },
  { value: "24/7", label: "Engineering Support", accent: "text-white" },
];

const manifestoTabs = [
  {
    id: "mission",
    label: "Our Mission",
    icon: Target,
    headline: "Eliminate Bottlenecks Through High-Velocity Engineering",
    content:
      "We empower ambitious startups and global enterprises with production-grade software, mobile ecosystems, and autonomous AI integrations that turn complex operational challenges into measurable competitive advantages.",
    highlight: "Speed + Architecture = Market Leadership",
  },
  {
    id: "vision",
    label: "Our Vision",
    icon: Eye,
    headline: "Defining the Next Standard of Intelligent Software",
    content:
      "To become a globally recognized technology partner synonymous with engineering precision, futuristic design systems, and cloud-native software that scales effortlessly from day one to millions of users.",
    highlight: "Built Today. Engineered for the Next Decade.",
  },
  {
    id: "philosophy",
    label: "Engineering Ethos",
    icon: Compass,
    headline: "Zero Bloat. Zero Shortcuts. Pure Craftsmanship.",
    content:
      "Every commit, API endpoint, and UI micro-interaction is crafted for longevity. We treat your product as our own — combining transparent weekly sprints with honest architectural leadership.",
    highlight: "Senior-Led Pods. Direct Communication.",
  },
];

const values = [
  {
    num: "01",
    icon: Zap,
    gradient: "from-[#3B82F6] to-[#38BDF8]",
    title: "Relentless Performance",
    description:
      "We obsess over milliseconds, clean architecture, and fluid 120Hz UX — because speed directly drives user trust and revenue.",
  },
  {
    num: "02",
    icon: Cpu,
    gradient: "from-[#38BDF8] to-[#818CF8]",
    title: "AI-Native Thinking",
    description:
      "We don't bolt AI on as an afterthought. We design intelligent workflows, RAG pipelines, and automation into the core of every system.",
  },
  {
    num: "03",
    icon: ShieldCheck,
    gradient: "from-[#2563EB] to-[#38BDF8]",
    title: "Enterprise-Grade Security",
    description:
      "From zero-trust authentication to encrypted data pipelines, security is engineered into every layer from day one.",
  },
  {
    num: "04",
    icon: Users,
    gradient: "from-[#6366F1] to-[#38BDF8]",
    title: "True Technical Partnership",
    description:
      "We operate as an extension of your leadership team — radical transparency, proactive roadmap advice, and shared ownership.",
  },
];

const techRow1 = [
  "Next.js",
  "React",
  "TypeScript",
  "Flutter",
  "Dart",
  "Node.js",
  "Tailwind CSS",
  "Framer Motion",
];

const techRow2 = [
  "Python",
  "FastAPI",
  "PostgreSQL",
  "MongoDB",
  "TensorFlow",
  "Gemini & OpenAI",
  "Docker",
  "AWS & Vercel",
];

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState(manifestoTabs[0].id);
  const currentTab =
    manifestoTabs.find((t) => t.id === activeTab) || manifestoTabs[0];
  const TabIcon = currentTab.icon;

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
      <div className="pointer-events-none absolute -top-16 left-1/2 h-[340px] w-[640px] -translate-x-1/2 rounded-full bg-[#3B82F6]/20 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* 1. Split Hero Header + Live Studio Pulse Card */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#0B1120]/75 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#38BDF8]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>ABOUT NEXORA TECHNOLOGIES</span>
            </div>

            <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              Architecting the{" "}
              <span className="text-gradient">Next Era of Software</span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              NEXORA Technologies is a next-generation software engineering
              studio focused on building high-performance web platforms,
              cross-platform mobile apps, and autonomous AI systems for
              ambitious businesses worldwide.
            </p>
          </motion.div>

          {/* Live Studio Operations Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="glass-card relative overflow-hidden rounded-2xl p-5">
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#3B82F6] to-[#38BDF8]" />
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-white">
                    NEXORA STUDIO // ONLINE
                  </span>
                </div>
                <Activity className="h-4 w-4 text-[#38BDF8]" />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-[#0B1120]/70 p-3">
                  <p className="text-[11px] text-slate-400">Core Focus</p>
                  <p className="mt-0.5 text-xs font-semibold text-white">
                    Web • Mobile • AI
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#0B1120]/70 p-3">
                  <p className="text-[11px] text-slate-400">Delivery Model</p>
                  <p className="mt-0.5 text-xs font-semibold text-[#38BDF8]">
                    Agile Weekly Sprints
                  </p>
                </div>
                <div className="col-span-2 flex items-center justify-between rounded-xl border border-white/10 bg-[#0B1120]/70 px-3.5 py-2.5">
                  <span className="flex items-center gap-2 text-xs text-slate-300">
                    <Globe2 className="h-4 w-4 text-[#38BDF8]" />
                    Global Remote Engineering Pods
                  </span>
                  <span className="rounded-full bg-[#3B82F6]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#38BDF8]">
                    Active
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 2. Interactive Manifesto Switcher + Stats Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Interactive Mission / Vision / Philosophy Console */}
          <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-7 lg:col-span-8">
            {/* Tab Pills */}
            <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
              {manifestoTabs.map((tab) => {
                const isActive = tab.id === activeTab;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="about-manifesto-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#38BDF8] shadow-[0_0_18px_rgba(56,189,248,0.3)]"
                      />
                    )}
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Morphing Tab Content */}
            <div className="mt-6 min-h-[155px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTab.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3B82F6]/20 text-[#38BDF8]">
                      <TabIcon className="h-5 w-5" />
                    </div>
                    <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
                      {currentTab.headline}
                    </h2>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {currentTab.content}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/25 bg-[#0B1120]/80 px-3.5 py-1 font-mono text-xs text-[#38BDF8]">
                    <Layers className="h-3.5 w-3.5" />
                    <span>{currentTab.highlight}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right: 2x2 Animated Stats Grid */}
          <div className="grid grid-cols-2 gap-3.5 lg:col-span-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -3 }}
                className="glass-card flex flex-col justify-center rounded-2xl p-5 text-center transition-colors hover:border-[#38BDF8]/40"
              >
                <p
                  className={`font-heading text-3xl font-extrabold sm:text-4xl ${stat.accent}`}
                >
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs font-medium text-slate-400">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3. Core Engineering Values (Bento DNA Grid) */}
        <div className="mt-14">
          <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
                OUR DNA
              </p>
              <h2 className="mt-1 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                Principles That Guide Every Build
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              Engineered for reliability, speed, and scale.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {values.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className="group glass-card relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#38BDF8]/45 hover:shadow-[0_12px_36px_rgba(59,130,246,0.16)]"
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${item.gradient} opacity-50 transition-opacity group-hover:opacity-100`}
                  />
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-md shadow-[#3B82F6]/25 transition-transform duration-300 group-hover:scale-105`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-heading text-lg font-bold text-white">
                        {item.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs font-bold text-slate-600 transition-colors group-hover:text-[#38BDF8]/80">
                      {item.num}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 4. Dual Infinite Animated Tech Stack Marquee */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-white/10 bg-[#0B1120]/70 py-8">
          <div className="mb-6 px-6 text-center">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
              <Code2 className="h-4 w-4" />
              <span>TECHNOLOGY ECOSYSTEM</span>
            </div>
            <h2 className="mt-1.5 font-heading text-2xl font-bold text-white">
              Modern Stack for Future-Proof Products
            </h2>
          </div>

          {/* Row 1: Left Scroll */}
          <div className="relative flex overflow-hidden">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              className="flex shrink-0 gap-3 pr-3"
            >
              {[...techRow1, ...techRow1].map((tech, i) => (
                <span
                  key={`${tech}-${i}`}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8]"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Row 2: Right Scroll */}
          <div className="relative mt-3 flex overflow-hidden">
            <motion.div
              animate={{ x: ["-50%", "0%"] }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              className="flex shrink-0 gap-3 pr-3"
            >
              {[...techRow2, ...techRow2].map((tech, i) => (
                <span
                  key={`${tech}-${i}`}
                  className="rounded-full border border-[#38BDF8]/20 bg-[#3B82F6]/10 px-5 py-2 font-mono text-xs font-medium text-[#38BDF8]"
                >
                  {tech}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* 5. Balanced Horizontal CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mt-14 flex flex-col items-center justify-between gap-5 overflow-hidden rounded-3xl border border-[#38BDF8]/25 bg-gradient-to-r from-[#0B1120] via-[#13203B] to-[#0B1120] px-7 py-8 sm:flex-row sm:px-10"
        >
          <div className="pointer-events-none absolute -top-20 left-1/3 h-44 w-72 rounded-full bg-[#3B82F6]/20 blur-[80px]" />
          <div className="relative text-center sm:text-left">
            <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
              Let’s Build Something Extraordinary
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-slate-300">
              Whether you’re launching a new startup or modernizing enterprise
              infrastructure, our team is ready to execute.
            </p>
          </div>
          <div className="relative flex shrink-0 flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#38BDF8] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#3B82F6]/30 transition-transform hover:scale-[1.03]"
            >
              Start a Conversation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#38BDF8]/50 hover:bg-white/10"
            >
              Explore Services
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
