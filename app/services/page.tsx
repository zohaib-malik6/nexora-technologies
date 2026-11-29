"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Globe,
  Smartphone,
  Code2,
  Cpu,
  Sparkles,
  Megaphone,
  Search,
  ShoppingCart,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Zap,
} from "lucide-react";

const services = [
  {
    num: "01",
    id: "web",
    title: "Web Development",
    subtitle: "High-Performance Platforms & SaaS",
    description:
      "We engineer lightning-fast, SEO-optimized web applications, enterprise portals, and scalable SaaS platforms built to handle global traffic.",
    icon: Globe,
    gradient: "from-[#3B82F6] to-[#38BDF8]",
    deliverables: [
      "Custom Next.js & React Web Apps",
      "Enterprise Admin Panels",
      "SaaS & Multi-Tenant Systems",
      "API & Database Optimization",
    ],
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "MongoDB"],
  },
  {
    num: "02",
    id: "mobile",
    title: "Mobile App Development",
    subtitle: "Cross-Platform & Native Experiences",
    description:
      "Fluid, 120Hz-ready mobile applications for iOS and Android with offline sync, real-time notifications, and pixel-perfect UI/UX.",
    icon: Smartphone,
    gradient: "from-[#38BDF8] to-[#818CF8]",
    deliverables: [
      "Cross-Platform iOS & Android",
      "Real-Time Sync & Push",
      "On-Device AI & Camera",
      "App Store & Play Store Launch",
    ],
    tech: ["Flutter", "Dart", "React Native", "Firebase", "GraphQL"],
  },
  {
    num: "03",
    id: "custom",
    title: "Custom Software & Cloud",
    subtitle: "Business Automation & DevOps",
    description:
      "End-to-end custom software and cloud infrastructure engineered around your exact workflows — eliminating bottlenecks and legacy limits.",
    icon: Code2,
    gradient: "from-[#2563EB] to-[#38BDF8]",
    deliverables: [
      "ERP, CRM & Inventory Systems",
      "Microservices & Cloud DevOps",
      "Third-Party API & Payments",
      "Automated CI/CD Pipelines",
    ],
    tech: ["Python", "FastAPI", "Docker", "AWS / Vercel", "Redis"],
  },
  {
    num: "04",
    id: "ai",
    title: "AI Integration & Automation",
    subtitle: "Intelligent Agents & Predictive Models",
    description:
      "Embed custom LLMs, computer vision, and automated decision pipelines directly into your products to unlock next-gen efficiency.",
    icon: Cpu,
    gradient: "from-[#38BDF8] to-[#3B82F6]",
    deliverables: [
      "Custom AI Chatbots & RAG",
      "Workflow & Doc Automation",
      "Computer Vision & ML Models",
      "AI Analytics Engines",
    ],
    tech: ["Gemini / OpenAI", "LangChain", "TensorFlow", "Python", "Vector DB"],
  },
  {
    num: "05",
    id: "marketing",
    title: "Performance Digital Marketing",
    subtitle: "Paid Acquisition & Revenue Growth",
    description:
      "Data-driven Meta, Google, and TikTok ad funnels engineered with conversion tracking and creative testing to maximize ROAS.",
    icon: Megaphone,
    gradient: "from-[#0EA5E9] to-[#6366F1]",
    deliverables: [
      "Meta, Google & TikTok Ads",
      "Conversion Rate Optimization",
      "Full-Funnel Lead Generation",
      "Live ROAS & Attribution Dashboards",
    ],
    tech: ["Meta Ads", "Google Ads", "GA4", "Pixel / CAPI", "HubSpot"],
  },
  {
    num: "06",
    id: "seo",
    title: "Technical SEO & Growth",
    subtitle: "Search Authority & Organic Traffic",
    description:
      "Core Web Vitals optimization, semantic schema architecture, and authority strategies that rank your brand at the top of search.",
    icon: Search,
    gradient: "from-[#38BDF8] to-[#0284C7]",
    deliverables: [
      "Technical & On-Page SEO Audits",
      "Core Web Vitals Optimization",
      "Semantic Schema & Content Hubs",
      "Local & Global Search Ranking",
    ],
    tech: ["Search Console", "Ahrefs", "Semrush", "Schema.org", "Lighthouse"],
  },
  {
    num: "07",
    id: "ecommerce",
    title: "Headless E-Commerce",
    subtitle: "High-Converting Digital Storefronts",
    description:
      "Custom Shopify, Next.js storefronts, and omnichannel inventory systems built for sub-second load times and 1-click checkouts.",
    icon: ShoppingCart,
    gradient: "from-[#3B82F6] to-[#818CF8]",
    deliverables: [
      "Custom Next.js & Shopify Stores",
      "Stripe & Local Payment Gateways",
      "Real-Time Inventory & Order Sync",
      "Abandoned Cart Recovery Flows",
    ],
    tech: ["Shopify Plus", "Next.js", "Stripe", "WooCommerce", "Sanity"],
  },
  {
    num: "08",
    id: "innovation",
    title: "Digital Innovation & UI/UX",
    subtitle: "Product Strategy & Design Systems",
    description:
      "From raw concept to investor-ready MVP, we craft futuristic design systems, interactive prototypes, and memorable brand identities.",
    icon: Sparkles,
    gradient: "from-[#6366F1] to-[#38BDF8]",
    deliverables: [
      "UI/UX Design Systems",
      "Rapid MVP for Startups",
      "Brand Identity & Prototyping",
      "UX Audits & Modernization",
    ],
    tech: ["Figma", "Framer Motion", "Tailwind CSS", "Design Tokens"],
  },
];

const pillars = [
  {
    icon: Zap,
    title: "Built for Speed",
    desc: "Sub-second load times, clean architecture, and edge-ready deployments.",
  },
  {
    icon: ShieldCheck,
    title: "Security First",
    desc: "Encrypted data pipelines, strict validation, and zero-trust standards.",
  },
  {
    icon: Layers,
    title: "Infinitely Scalable",
    desc: "Modular codebases designed to grow seamlessly from MVP to enterprise.",
  },
];

export default function ServicesPage() {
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
      <div className="pointer-events-none absolute -top-16 left-1/2 h-[360px] w-[640px] -translate-x-1/2 rounded-full bg-[#3B82F6]/20 blur-[130px]" />
      <div className="pointer-events-none absolute top-1/2 right-0 h-[300px] w-[300px] rounded-full bg-[#38BDF8]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#0B1120]/75 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#38BDF8]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>FULL-SPECTRUM CAPABILITIES</span>
          </div>

          <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            Engineering & Growth for{" "}
            <span className="text-gradient">Modern Enterprises</span>
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            From high-converting web platforms, mobile apps, and autonomous AI
            to performance marketing and technical SEO — NEXORA delivers
            end-to-end digital scale.
          </p>
        </motion.div>

        {/* Balanced 8-Card Bento Services Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (index % 2) * 0.08 }}
                className="group glass-card relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#38BDF8]/45 hover:shadow-[0_12px_40px_rgba(59,130,246,0.18)]"
              >
                {/* Top Gradient Accent Line */}
                <div
                  className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${service.gradient} opacity-55 transition-opacity group-hover:opacity-100`}
                />

                {/* Subtle Corner Hover Glow */}
                <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#38BDF8]/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />

                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${service.gradient} text-white shadow-lg shadow-[#3B82F6]/25 transition-transform duration-300 group-hover:scale-105`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-[#38BDF8]">
                          {service.subtitle}
                        </p>
                        <h2 className="font-heading text-xl font-bold text-white">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <span className="font-mono text-xs font-bold text-slate-600 transition-colors group-hover:text-[#38BDF8]/80">
                      {service.num}
                    </span>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-slate-300">
                    {service.description}
                  </p>

                  {/* Tech Stack Badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.tech.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-[#0B1120]/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-300 transition-colors group-hover:border-[#38BDF8]/25"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Deliverables Box */}
                <div className="mt-5 rounded-xl border border-white/10 bg-[#0B1120]/65 p-4">
                  <div className="mb-2.5 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Key Deliverables
                    </span>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#38BDF8] opacity-80 transition-opacity hover:opacity-100"
                    >
                      Inquire <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <ul className="grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2">
                    {service.deliverables.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-xs text-slate-200"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Engineering Pillars Strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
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
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Balanced Horizontal CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mt-14 flex flex-col items-center justify-between gap-5 overflow-hidden rounded-3xl border border-[#38BDF8]/25 bg-gradient-to-r from-[#0B1120] via-[#13203B] to-[#0B1120] px-7 py-8 sm:flex-row sm:px-10"
        >
          <div className="pointer-events-none absolute -top-20 left-1/3 h-44 w-72 rounded-full bg-[#3B82F6]/20 blur-[80px]" />
          <div className="relative text-center sm:text-left">
            <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
              Have a Complex Product in Mind?
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-slate-300">
              Let’s architect a scalable solution tailored to your timeline,
              budget, and long-term vision.
            </p>
          </div>
          <Link
            href="/contact"
            className="group relative inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#38BDF8] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#3B82F6]/30 transition-transform hover:scale-[1.03]"
          >
            Book a Free Consultation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </main>
  );
}