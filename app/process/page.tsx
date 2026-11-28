"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock,
  GitBranch,
  MessageSquareCode,
  Sparkles,
  Terminal,
  Activity,
} from "lucide-react";

const steps = [
  {
    number: "01",
    phase: "Discovery & Architecture",
    shortTitle: "Discovery",
    duration: "Week 1",
    progress: 20,
    icon: Search,
    gradient: "from-[#3B82F6] to-[#38BDF8]",
    description:
      "We dissect your business goals, user journeys, and technical constraints to engineer a rock-solid system blueprint before writing a single line of code.",
    outputs: [
      "Technical Specification & PRD",
      "System & Database Architecture",
      "Milestone Roadmap & Sprint Plan",
    ],
    terminalLogs: [
      "$ nexora init --scope=enterprise",
      "✓ Auditing business workflows & bottlenecks",
      "✓ Designing high-availability DB schema",
      "✓ Architecture blueprint locked [Ready]",
    ],
  },
  {
    number: "02",
    phase: "UI/UX & Interactive Prototyping",
    shortTitle: "Design",
    duration: "Week 2",
    progress: 40,
    icon: PenTool,
    gradient: "from-[#38BDF8] to-[#818CF8]",
    description:
      "Our designers craft high-contrast, futuristic interfaces and clickable prototypes so you can experience the exact product flow early.",
    outputs: [
      "High-Fidelity Figma Design System",
      "Interactive Clickable Prototype",
      "Responsive Mobile & Web Layouts",
    ],
    terminalLogs: [
      "$ nexora design --tokens=futuristic",
      "✓ Generating dark-first component library",
      "✓ Prototyping 120Hz micro-interactions",
      "✓ Client UX sign-off verified [100%]",
    ],
  },
  {
    number: "03",
    phase: "Agile Engineering & AI Integration",
    shortTitle: "Build & AI",
    duration: "Weeks 3 – 6",
    progress: 65,
    icon: Code2,
    gradient: "from-[#2563EB] to-[#38BDF8]",
    description:
      "Senior full-stack, mobile, and AI engineers build your product in focused weekly sprints with clean, modular, and infinitely scalable codebases.",
    outputs: [
      "Production Frontend & Backend APIs",
      "AI / LLM & Third-Party Integrations",
      "Weekly Live Staging Demos",
    ],
    terminalLogs: [
      "$ nexora build --stack=nextjs,flutter,fastapi",
      "✓ Deploying modular microservices & REST APIs",
      "✓ Connecting autonomous AI & RAG pipelines",
      "✓ Weekly staging build live [v1.4.0]",
    ],
  },
  {
    number: "04",
    phase: "QA, Security & Performance Audit",
    shortTitle: "QA & Audit",
    duration: "Week 7",
    progress: 85,
    icon: ShieldCheck,
    gradient: "from-[#38BDF8] to-[#3B82F6]",
    description:
      "Rigorous automated testing, load benchmarking, and zero-trust security checks ensure your platform performs flawlessly under real-world traffic.",
    outputs: [
      "End-to-End Automated Test Suite",
      "Security & Vulnerability Hardening",
      "Core Web Vitals & Latency Tuning",
    ],
    terminalLogs: [
      "$ nexora audit --security=zero-trust",
      "✓ Running 420+ E2E automated test cases",
      "✓ Stress testing 10k concurrent requests",
      "✓ Core Web Vitals: 99/100 [Passed]",
    ],
  },
  {
    number: "05",
    phase: "Deployment & Continuous Scale",
    shortTitle: "Launch",
    duration: "Launch & Beyond",
    progress: 100,
    icon: Rocket,
    gradient: "from-[#6366F1] to-[#38BDF8]",
    description:
      "Zero-downtime production rollout on global cloud infrastructure, backed by real-time monitoring, analytics, and ongoing feature evolution.",
    outputs: [
      "CI/CD Cloud & App Store Launch",
      "24/7 Uptime & Error Monitoring",
      "Post-Launch Scaling & Support",
    ],
    terminalLogs: [
      "$ nexora deploy --env=production --edge",
      "✓ Zero-downtime rollout across global nodes",
      "✓ Enabling 24/7 telemetry & auto-scaling",
      "✓ System LIVE — 99.99% Uptime Active",
    ],
  },
];

const guarantees = [
  {
    icon: GitBranch,
    title: "Weekly Sprint Releases",
    desc: "Test live staging builds every single week — never wait in the dark.",
  },
  {
    icon: MessageSquareCode,
    title: "Direct Engineer Access",
    desc: "Communicate directly with the architects building your product.",
  },
  {
    icon: Clock,
    title: "Predictable Delivery",
    desc: "Clear milestones, transparent timelines, and zero surprises.",
  },
];

export default function ProcessPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = steps[activeIndex];
  const ActiveIcon = current.icon;

  const handlePrev = () =>
    setActiveIndex((prev) => (prev === 0 ? steps.length - 1 : prev - 1));
  const handleNext = () =>
    setActiveIndex((prev) => (prev === steps.length - 1 ? 0 : prev + 1));

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#101827] pt-24 pb-16 text-white">
      {/* Subtle Cyber Grid + Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(56, 189, 248, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.12) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="pointer-events-none absolute -top-16 left-1/2 h-[340px] w-[620px] -translate-x-1/2 rounded-full bg-[#3B82F6]/20 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Balanced Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#0B1120]/75 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#38BDF8]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>INTERACTIVE ENGINEERING PIPELINE</span>
          </div>

          <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            From Raw Idea to{" "}
            <span className="text-gradient">Production Scale</span>
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            Explore our 5-phase execution engine. Click any stage below to
            inspect the live workflow, deliverables, and architecture standards.
          </p>
        </motion.div>

        {/* 1. Interactive Horizontal Pipeline Rail */}
        <div className="mt-10">
          <div className="relative grid grid-cols-5 gap-2 sm:gap-3">
            {/* Background Connector Track */}
            <div className="pointer-events-none absolute top-1/2 left-6 right-6 -z-10 hidden h-[2px] -translate-y-1/2 bg-white/10 sm:block" />
            {/* Animated Active Progress Beam */}
            <motion.div
              className="pointer-events-none absolute top-1/2 left-6 -z-10 hidden h-[2px] -translate-y-1/2 bg-gradient-to-r from-[#3B82F6] to-[#38BDF8] shadow-[0_0_12px_#38BDF8] sm:block"
              animate={{ width: `${(activeIndex / (steps.length - 1)) * 90}%` }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
            />

            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === activeIndex;
              const isPassed = idx < activeIndex;

              return (
                <button
                  key={step.number}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex flex-col items-center gap-2 rounded-2xl border p-3 text-center transition-all duration-300 sm:p-4 ${
                    isActive
                      ? "border-[#38BDF8]/60 bg-[#0B1120]/95 shadow-[0_0_28px_rgba(56,189,248,0.22)]"
                      : isPassed
                        ? "border-[#3B82F6]/30 bg-[#0B1120]/70 hover:border-[#38BDF8]/40"
                        : "border-white/10 bg-[#0B1120]/50 hover:border-white/25 hover:bg-[#0B1120]/80"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 ${
                      isActive
                        ? `bg-gradient-to-br ${step.gradient} text-white shadow-lg shadow-[#3B82F6]/30 scale-105`
                        : isPassed
                          ? "bg-[#3B82F6]/20 text-[#38BDF8]"
                          : "bg-white/5 text-slate-400 group-hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>

                  <div className="leading-tight">
                    <span
                      className={`block font-mono text-[10px] font-bold ${
                        isActive ? "text-[#38BDF8]" : "text-slate-500"
                      }`}
                    >
                      PHASE {step.number}
                    </span>
                    <span
                      className={`mt-0.5 hidden text-xs font-semibold sm:block ${
                        isActive ? "text-white" : "text-slate-300"
                      }`}
                    >
                      {step.shortTitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Interactive Blueprint Command Console */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.number}
              initial={{ opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.99 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8"
            >
              {/* Top Gradient Accent Hairline */}
              <div
                className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${current.gradient}`}
              />

              {/* Giant Subtle Phase Watermark */}
              <span className="pointer-events-none absolute -top-4 right-6 select-none font-heading text-[110px] font-black leading-none text-white/[0.03] sm:text-[150px]">
                {current.number}
              </span>

              <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Left Column: Phase Overview + Live Terminal */}
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${current.gradient} text-white shadow-lg shadow-[#3B82F6]/30`}
                      >
                        <ActiveIcon className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-[#38BDF8]">
                            STAGE {current.number} / 05
                          </span>
                          <span className="rounded-full border border-[#38BDF8]/30 bg-[#3B82F6]/15 px-2.5 py-0.5 font-mono text-[11px] text-[#38BDF8]">
                            {current.duration}
                          </span>
                        </div>
                        <h2 className="mt-1 font-heading text-2xl font-extrabold text-white sm:text-3xl">
                          {current.phase}
                        </h2>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {current.description}
                    </p>
                  </div>

                  {/* Simulated Live Engineering Terminal */}
                  <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#070C17]">
                    <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                      </div>
                      <span className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                        <Terminal className="h-3 w-3 text-[#38BDF8]" />
                        nexora-pipeline.log
                      </span>
                    </div>
                    <div className="space-y-1.5 p-4 font-mono text-xs">
                      {current.terminalLogs.map((log, i) => (
                        <motion.p
                          key={log}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.09 }}
                          className={
                            i === 0
                              ? "text-[#38BDF8]"
                              : i === current.terminalLogs.length - 1
                                ? "text-emerald-400"
                                : "text-slate-300"
                          }
                        >
                          {log}
                        </motion.p>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Deliverables + Progress + Controls */}
                <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1120]/75 p-6 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Verified Phase Outputs
                      </span>
                      <Activity className="h-4 w-4 text-[#38BDF8]" />
                    </div>

                    <ul className="mt-4 space-y-3">
                      {current.outputs.map((output) => (
                        <li
                          key={output}
                          className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-3.5 py-2.5 text-sm text-slate-200"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                          <span>{output}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Lifecycle Completion Bar */}
                    <div className="mt-6">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">
                          Project Lifecycle Progress
                        </span>
                        <span className="font-mono font-bold text-[#38BDF8]">
                          {current.progress}%
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${current.progress}%` }}
                          transition={{ duration: 0.5 }}
                          className={`h-full rounded-full bg-gradient-to-r ${current.gradient}`}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Prev / Next Navigation Controls */}
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                    <button
                      onClick={handlePrev}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#38BDF8]/50 hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Previous
                    </button>

                    <button
                      onClick={handleNext}
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#38BDF8] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-[#3B82F6]/30 transition-transform hover:scale-[1.03]"
                    >
                      Next Phase
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3. Delivery Guarantees */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {guarantees.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-[#0B1120]/65 p-5 transition-colors hover:border-[#38BDF8]/30"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/15 text-[#38BDF8]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* 4. Balanced Horizontal CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mt-12 flex flex-col items-center justify-between gap-5 overflow-hidden rounded-3xl border border-[#38BDF8]/25 bg-gradient-to-r from-[#0B1120] via-[#13203B] to-[#0B1120] px-7 py-8 sm:flex-row sm:px-10"
        >
          <div className="pointer-events-none absolute -top-20 left-1/3 h-44 w-72 rounded-full bg-[#3B82F6]/20 blur-[80px]" />
          <div className="relative text-center sm:text-left">
            <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
              Ready to Kick Off Phase 01?
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-slate-300">
              Share your idea with our engineering team and get a clear
              technical roadmap within 48 hours.
            </p>
          </div>
          <div className="relative flex shrink-0 flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#38BDF8] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#3B82F6]/30 transition-transform hover:scale-[1.03]"
            >
              Start Your Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#38BDF8]/50 hover:bg-white/10"
            >
              See Our Work
            </Link>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
