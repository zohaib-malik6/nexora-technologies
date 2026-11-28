"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import {
  Phone,
  Mail,
  ArrowUpRight,
  ArrowUp,
  MessageCircle,
  Copy,
  Check,
  Send,
  Loader2,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  Globe,
  Sparkles,
  Terminal,
  Clock,
} from "lucide-react";

const companyLinks = [
  { name: "Home", href: "/" },
  { name: "Our Process", href: "/process" },
  { name: "Case Studies", href: "/portfolio" },
  { name: "About Studio", href: "/about" },
  { name: "Contact Us", href: "/contact" },
];

const serviceLinks = [
  { name: "Web Platforms & SaaS", href: "/services" },
  { name: "120Hz Mobile Apps", href: "/services" },
  { name: "Custom Software & APIs", href: "/services" },
  { name: "AI Agents & Automation", href: "/services" },
  { name: "UI/UX & Product MVPs", href: "/services" },
];

const telemetryItems = [
  { icon: Globe, label: "Global Delivery", value: "15+ Regions" },
  { icon: ShieldCheck, label: "Security", value: "Zero-Trust" },
  { icon: Cpu, label: "Core Stack", value: "Next.js • Flutter • AI" },
  { icon: Clock, label: "Response SLA", value: "< 4 Hours" },
];

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [quickEmail, setQuickEmail] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Cursor-tracking spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 28 });
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(56, 189, 248, 0.12), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!footerRef.current) return;
    const rect = footerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleCopy = (value: string, key: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleQuickPing = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickEmail.trim()) return;

    setSending(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Quick Footer Lead",
          email: quickEmail,
          phone: "Not provided",
          company: "Footer Callback Request",
          service: "General Consultation",
          budget: "TBD",
          message: `Client requested a quick technical callback from the website footer using email: ${quickEmail}`,
        }),
      });

      if (!res.ok) throw new Error("Failed to send");
      setSent(true);
      setQuickEmail("");
    } catch {
      setErrorMsg(
        "Unable to send right now. Please use WhatsApp or Contact page.",
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <footer
      ref={footerRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-t border-white/10 bg-[#050914] text-slate-300"
    >
      {/* Top Laser Gradient Hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/80 to-transparent" />

      {/* Background Cyber Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(56, 189, 248, 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.12) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Interactive Cursor Spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: spotlight }}
      />

      {/* Top Ambient Glow */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[620px] -translate-x-1/2 rounded-full bg-[#3B82F6]/15 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-16 pb-10">
        {/* 1. Executive Pre-Footer Command Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0D1526]/95 via-[#09101E]/95 to-[#060B16]/95 p-7 shadow-2xl sm:p-10">
          <div className="pointer-events-none absolute top-0 right-0 h-48 w-48 rounded-full bg-[#38BDF8]/15 blur-[80px]" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Pitch */}
            <div className="lg:col-span-7">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#3B82F6]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#38BDF8]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>READY TO SCALE YOUR VISION?</span>
              </div>

              <h2 className="font-heading text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                Let’s Architect Something{" "}
                <span className="text-gradient">Extraordinary Together.</span>
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
                Drop your work email for an instant technical callback, or jump
                straight into a live WhatsApp consultation with our engineering
                team.
              </p>
            </div>

            {/* Right Interactive Quick-Ping Form */}
            <div className="lg:col-span-5">
              {sent ? (
                <div className="flex items-center gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-emerald-300">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-400" />
                  <div className="text-xs leading-relaxed">
                    <p className="font-semibold text-white">
                      Callback Request Received!
                    </p>
                    <p className="text-emerald-200/80">
                      Our team will reach out to your inbox within 4 hours.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickPing} className="space-y-2.5">
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      type="email"
                      required
                      value={quickEmail}
                      onChange={(e) => setQuickEmail(e.target.value)}
                      placeholder="Enter your work email..."
                      className="flex-1 rounded-xl border border-white/15 bg-[#050914]/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#38BDF8]"
                    />
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#38BDF8] px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-[#3B82F6]/30 transition-transform hover:scale-[1.02] disabled:opacity-60"
                    >
                      {sending ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <>
                          <span>Get Callback</span>
                          <Send className="h-3.5 w-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                  {errorMsg && (
                    <p className="text-xs text-rose-400">{errorMsg}</p>
                  )}
                  <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Terminal className="h-3 w-3 text-[#38BDF8]" />
                      Direct to engineering leadership
                    </span>
                    <a
                      href="https://wa.me/923420442565"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-emerald-400 hover:underline"
                    >
                      <MessageCircle className="h-3 w-3" />
                      Or WhatsApp now
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* 2. Live System Telemetry Strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {telemetryItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-[#090F1D]/70 px-4 py-3"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/15 text-[#38BDF8]">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 leading-tight">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
                    {item.label}
                  </p>
                  <p className="truncate font-mono text-xs font-semibold text-slate-200">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3. Main Architectural Navigation & Direct Desk Grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-white/10 pt-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-4">
            <Link href="/" className="group inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#38BDF8] to-[#3B82F6] font-heading text-xl font-black text-white shadow-lg shadow-[#3B82F6]/30 transition-transform group-hover:scale-105">
                N
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-heading text-xl font-extrabold tracking-wider text-white">
                  NEXORA
                </span>
                <span className="mt-0.5 text-[10px] font-semibold tracking-[0.28em] text-[#38BDF8]">
                  TECHNOLOGIES
                </span>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Next-generation software engineering studio crafting scalable web
              platforms, fluid cross-platform mobile apps, and autonomous AI
              systems for global innovators.
            </p>

            {/* Social & Instant Action Icons */}
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="https://www.linkedin.com/in/zohaib-malik-125378267"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:border-[#38BDF8]/50 hover:bg-[#3B82F6]/15 hover:text-[#38BDF8]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>

              <a
                href="https://wa.me/923420442565"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:border-emerald-500/50 hover:bg-emerald-500/15 hover:text-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
              </a>

              <a
                href="mailto:zohaibmalikzm401@gmail.com"
                aria-label="Email"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:border-[#38BDF8]/50 hover:bg-[#3B82F6]/15 hover:text-[#38BDF8]"
              >
                <Mail className="h-4 w-4" />
              </a>

              <span className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                ONLINE
              </span>
            </div>
          </div>

          {/* Column 2: Capabilities */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-white">
              Solutions
            </h3>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-[#38BDF8]"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1 text-sm text-slate-400 transition-colors hover:text-[#38BDF8]"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Engineering Desk (Interactive Copy Cards) */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-white">
              Direct Engineering Desk
            </h3>

            <div className="mt-4 space-y-2.5">
              {[
                {
                  key: "p1",
                  label: "+92 342 0442565",
                  href: "tel:+923420442565",
                  raw: "+923420442565",
                  icon: Phone,
                },
                {
                  key: "p2",
                  label: "+92 327 0070566",
                  href: "tel:+923270070566",
                  raw: "+923270070566",
                  icon: Phone,
                },
                {
                  key: "mail",
                  label: "zohaibmalikzm401@gmail.com",
                  href: "mailto:zohaibmalikzm401@gmail.com",
                  raw: "zohaibmalikzm401@gmail.com",
                  icon: Mail,
                },
              ].map((contact) => {
                const Icon = contact.icon;
                return (
                  <div
                    key={contact.key}
                    className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#0A1120]/80 px-3.5 py-2.5 transition-colors hover:border-[#38BDF8]/40"
                  >
                    <a
                      href={contact.href}
                      className="flex min-w-0 items-center gap-2.5 text-xs text-slate-200 transition-colors hover:text-[#38BDF8]"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                      <span className="truncate font-mono">
                        {contact.label}
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(contact.raw, contact.key)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-medium text-slate-400 transition-colors hover:border-[#38BDF8]/40 hover:text-white"
                    >
                      {copiedKey === contact.key ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4. Massive Architectural Brand Wordmark */}
        <div className="mt-14 select-none overflow-hidden border-t border-white/5 pt-8 text-center">
          <p className="bg-gradient-to-b from-white/[0.12] via-white/[0.04] to-transparent bg-clip-text font-heading text-5xl font-black tracking-[0.22em] text-transparent sm:text-7xl lg:text-8xl">
            NEXORA
          </p>
        </div>

        {/* 5. Bottom Legal & Back-to-Top Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 NEXORA Technologies. All rights reserved.</p>

          <div className="flex items-center gap-5">
            <span className="hidden font-mono text-[11px] text-slate-600 md:inline">
              ENGINEERED FOR GLOBAL SCALE
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] text-slate-300 transition-all hover:border-[#38BDF8]/50 hover:bg-[#3B82F6]/10 hover:text-[#38BDF8]"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
