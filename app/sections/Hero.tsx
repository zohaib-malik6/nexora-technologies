"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Globe,
  Smartphone,
  Cloud,
  Sparkles,
  Terminal,
  Zap,
  Radio,
  Megaphone,
  Search,
  Palette,
  ShoppingCart,
} from "lucide-react";

const coreNodes = [
  {
    id: "ai",
    label: "AI & Agents",
    short: "AI",
    icon: Cpu,
    pos: { left: "50%", top: "0%" },
    metric: "12ms",
    metricLabel: "Neural Inference",
    headline: "Autonomous AI Pipelines",
    detail:
      "Custom RAG systems, LLM copilots, and edge computer vision engineered for real-time enterprise decisions.",
    command: "nexora.deploy('ai-neural-core', { latency: '12ms' })",
  },
  {
    id: "web",
    label: "Web Systems",
    short: "WEB",
    icon: Globe,
    pos: { left: "85.35%", top: "14.65%" },
    metric: "99.99%",
    metricLabel: "Global Uptime",
    headline: "Edge-First Web Platforms",
    detail:
      "Sub-second Next.js SaaS ecosystems, real-time analytics dashboards, and high-throughput APIs built to scale.",
    command: "nexora.deploy('edge-web-mesh', { regions: 14 })",
  },
  {
    id: "mobile",
    label: "Mobile Apps",
    short: "APP",
    icon: Smartphone,
    pos: { left: "100%", top: "50%" },
    metric: "120Hz",
    metricLabel: "Native Fluidity",
    headline: "Cross-Platform Mobile",
    detail:
      "Pixel-perfect Flutter & native iOS/Android experiences with offline sync, biometrics, and fluid micro-physics.",
    command: "nexora.deploy('mobile-120hz', { targets: ['iOS', 'Android'] })",
  },
  {
    id: "marketing",
    label: "Digital Marketing",
    short: "ADS",
    icon: Megaphone,
    pos: { left: "85.35%", top: "85.35%" },
    metric: "4.8x",
    metricLabel: "Average ROAS",
    headline: "Performance Digital Marketing",
    detail:
      "Data-driven Meta, Google, and TikTok ad funnels paired with conversion rate optimization to scale revenue fast.",
    command: "nexora.launch('growth-campaigns', { targetROAS: '4.8x' })",
  },
  {
    id: "seo",
    label: "SEO & Growth",
    short: "SEO",
    icon: Search,
    pos: { left: "50%", top: "100%" },
    metric: "#1 Rank",
    metricLabel: "Organic Authority",
    headline: "Technical SEO & Organic Growth",
    detail:
      "Core Web Vitals optimization, semantic schema architecture, and authority link strategies that dominate search rankings.",
    command: "nexora.optimize('technical-seo', { coreWebVitals: 100 })",
  },
  {
    id: "uiux",
    label: "UI/UX Design",
    short: "UI/UX",
    icon: Palette,
    pos: { left: "14.65%", top: "85.35%" },
    metric: "+68%",
    metricLabel: "User Retention",
    headline: "Futuristic UI/UX & Branding",
    detail:
      "High-converting design systems, interactive prototypes, and memorable brand identities built for modern digital products.",
    command: "nexora.craft('design-system', { tokens: 'cyber-v4' })",
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    short: "CLOUD",
    icon: Cloud,
    pos: { left: "0%", top: "50%" },
    metric: "Zero-Trust",
    metricLabel: "Security Layer",
    headline: "Resilient Cloud Architecture",
    detail:
      "Auto-scaling microservices, encrypted data pipelines, and automated CI/CD engineered for mission-critical load.",
    command: "nexora.deploy('zero-trust-cloud', { autoscale: true })",
  },
  {
    id: "ecommerce",
    label: "E-Commerce",
    short: "SHOP",
    icon: ShoppingCart,
    pos: { left: "14.65%", top: "14.65%" },
    metric: "+185%",
    metricLabel: "Checkout Speed",
    headline: "Headless E-Commerce Stores",
    detail:
      "Custom Shopify, Next.js storefronts, and omnichannel inventory systems engineered for maximum cart conversion.",
    command: "nexora.deploy('headless-commerce', { checkout: '1-click' })",
  },
];

export default function Hero() {
  const [activeId, setActiveId] = useState("ai");
  const containerRef = useRef<HTMLElement>(null);

  // Cursor-reactive spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28 });

  const spotlightBg = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(56, 189, 248, 0.16), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const activeNode = coreNodes.find((n) => n.id === activeId) || coreNodes[0];
  const ActiveIcon = activeNode.icon;

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[88vh] items-center overflow-hidden bg-[#0B1120] pt-24 pb-12 text-white"
    >
      {/* Scoped GPU-Accelerated Orbit Keyframes (Pauses smoothly on hover) */}
      <style>{`
        @keyframes nexora-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes nexora-counter-orbit {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .orbit-track {
          animation: nexora-orbit 28s linear infinite;
        }
        .orbit-node-upright {
          animation: nexora-counter-orbit 28s linear infinite;
        }
        .orbit-stage:hover .orbit-track,
        .orbit-stage:hover .orbit-node-upright {
          animation-play-state: paused;
        }
      `}</style>

      {/* 1. Background Video + Interactive Spotlight Layer */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover opacity-20"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Deep Navy Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/90 via-[#101827]/80 to-[#101827]" />

        {/* Subtle Tech Grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(56, 189, 248, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.1) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />

        {/* Cursor-Following Radial Spotlight */}
        <motion.div
          className="absolute inset-0 transition-opacity duration-300"
          style={{ background: spotlightBg }}
        />
      </div>

      {/* 2. Main Stage */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Left Column: Kinetic Editorial Copy + Advanced HUD Readout */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/35 bg-[#0B1120]/80 px-3.5 py-1 text-[11px] font-semibold tracking-widest text-[#38BDF8] shadow-[0_0_20px_rgba(56,189,248,0.15)] backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>NEXORA // FULL-SPECTRUM DIGITAL & AI STUDIO</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-heading text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[54px]"
            >
              Software & Growth{" "}
              <span className="text-gradient">Engineered to Scale.</span>
            </motion.h1>

            {/* Advanced HUD Capability Readout */}
            <div className="relative mt-6 min-h-[126px] overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-[#070C17]/80 p-4 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl">
              {/* Futuristic Corner Brackets */}
              <span className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-[#38BDF8]" />
              <span className="pointer-events-none absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-[#38BDF8]" />
              <span className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-[#38BDF8]" />
              <span className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-[#38BDF8]" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-heading text-sm font-bold text-[#38BDF8]">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#3B82F6]/20 text-[#38BDF8]">
                        <ActiveIcon className="h-4 w-4" />
                      </span>
                      {activeNode.headline}
                    </span>

                    <div className="flex items-center gap-2">
                      {/* Animated Live Signal Bars */}
                      <div className="flex h-3 items-end gap-0.5">
                        <motion.span
                          animate={{ height: ["35%", "100%", "45%"] }}
                          transition={{ duration: 1.1, repeat: Infinity }}
                          className="w-0.5 rounded-full bg-[#38BDF8]"
                        />
                        <motion.span
                          animate={{ height: ["80%", "30%", "95%"] }}
                          transition={{ duration: 0.9, repeat: Infinity }}
                          className="w-0.5 rounded-full bg-[#3B82F6]"
                        />
                        <motion.span
                          animate={{ height: ["50%", "90%", "35%"] }}
                          transition={{ duration: 1.3, repeat: Infinity }}
                          className="w-0.5 rounded-full bg-[#38BDF8]"
                        />
                      </div>
                      <span className="rounded-full border border-[#38BDF8]/30 bg-[#3B82F6]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#38BDF8]">
                        {activeNode.metric} • {activeNode.metricLabel}
                      </span>
                    </div>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {activeNode.detail}
                  </p>

                  <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 font-mono text-[11px]">
                    <span className="flex items-center gap-2 truncate text-slate-400">
                      <Terminal className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                      <span className="truncate">{activeNode.command}</span>
                    </span>
                    <span className="ml-2 hidden shrink-0 items-center gap-1 text-[10px] text-emerald-400 sm:inline-flex">
                      <Radio className="h-3 w-3 animate-pulse" />
                      LIVE
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Action Dock */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-6 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/contact"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#3B82F6] to-[#38BDF8] px-7 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-transform hover:scale-[1.03]"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#38BDF8]/50 hover:bg-white/10"
              >
                <Zap className="h-4 w-4 text-[#38BDF8]" />
                Explore Case Studies
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Continuously Orbiting 8-Service NEXORA Reactor Core */}
          <div className="flex flex-col items-center justify-center lg:col-span-6">
            <div className="orbit-stage relative flex h-[310px] w-[310px] items-center justify-center sm:h-[410px] sm:w-[410px]">
              {/* Rotating Conic Radar Sweep */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute inset-4 rounded-full opacity-25"
                style={{
                  background:
                    "conic-gradient(from 0deg, transparent 0deg, transparent 270deg, rgba(56, 189, 248, 0.55) 360deg)",
                }}
              />

              {/* Outer Static Dashed Ring */}
              <div className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-[#38BDF8]/25" />

              {/* Middle Counter-Rotating Ring with Glowing Satellite Dots */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute inset-12 rounded-full border border-[#3B82F6]/35 shadow-[0_0_40px_rgba(59,130,246,0.14)]"
              >
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#38BDF8] shadow-[0_0_12px_#38BDF8]" />
                <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#3B82F6] shadow-[0_0_10px_#3B82F6]" />
              </motion.div>

              {/* Inner Pulsing Halo */}
              <motion.div
                animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.75, 0.35] }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute h-36 w-36 rounded-full bg-gradient-to-br from-[#3B82F6]/35 to-[#38BDF8]/25 blur-2xl"
              />

              {/* Center NEXORA Core Emblem */}
              <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-3xl border border-[#38BDF8]/45 bg-[#0B1120]/95 shadow-[0_0_50px_rgba(56,189,248,0.3)] backdrop-blur-xl sm:h-28 sm:w-28">
                <span className="font-heading text-3xl font-black text-gradient sm:text-4xl">
                  N
                </span>
                <span className="mt-0.5 font-mono text-[9px] tracking-[0.25em] text-[#38BDF8]">
                  CORE v4
                </span>
              </div>

              {/* Rotating Orbit Track Holding All 8 Interactive Service Nodes */}
              <div className="orbit-track absolute inset-0 z-20">
                {coreNodes.map((node) => {
                  const Icon = node.icon;
                  const isActive = node.id === activeId;

                  return (
                    <div
                      key={node.id}
                      style={{ left: node.pos.left, top: node.pos.top }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      {/* Counter-rotating wrapper keeps button upright while orbiting */}
                      <div className="orbit-node-upright">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.94 }}
                          onClick={() => setActiveId(node.id)}
                          className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-2 text-[11px] font-semibold backdrop-blur-xl transition-all duration-300 ${
                            isActive
                              ? "border-[#38BDF8] bg-gradient-to-r from-[#3B82F6] to-[#38BDF8] text-white shadow-[0_0_26px_rgba(56,189,248,0.65)]"
                              : "border-white/15 bg-[#0B1120]/92 text-slate-200 hover:border-[#38BDF8]/60 hover:text-white"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5 shrink-0" />
                          <span className="hidden sm:inline">{node.label}</span>
                          <span className="sm:hidden">{node.short}</span>
                        </motion.button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="mt-9 font-mono text-[11px] text-slate-500">
              [ Hover to pause orbit • Click any of the 8 nodes to inspect ]
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}