"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { Menu, X, ArrowUpRight, Terminal } from "lucide-react";

const navLinks = [
  { num: "01", name: "Home", href: "/" },
  { num: "02", name: "Services", href: "/services" },
  { num: "03", name: "Process", href: "/process" },
  { num: "04", name: "Portfolio", href: "/portfolio" },
  { num: "05", name: "About", href: "/about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  const pathname = usePathname();

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 30);
  });

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-3.5">
      {/* Main Expanding Cyber-Dock Shell */}
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.72,
          clipPath: "inset(0% 42% 0% 42% round 999px)",
        }}
        animate={{
          opacity: 1,
          scale: 1,
          clipPath: "inset(0% 0% 0% 0% round 999px)",
        }}
        transition={{
          duration: 0.85,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`relative flex w-full items-center justify-between overflow-hidden transition-all duration-500 ${
          scrolled
            ? "max-w-5xl rounded-full border border-[#38BDF8]/30 bg-[#070C17]/88 px-4 py-2 shadow-[0_10px_45px_rgba(56,189,248,0.16)] backdrop-blur-2xl"
            : "max-w-6xl rounded-full border border-white/15 bg-[#070C17]/70 px-5 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-xl"
        }`}
      >
        {/* One-Time Boot Laser Sweep Across Navbar on Page Load */}
        <motion.div
          initial={{ x: "-100%", opacity: 0.9 }}
          animate={{ x: "200%", opacity: 0 }}
          transition={{ duration: 1.2, delay: 0.35, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#38BDF8]/25 to-transparent skew-x-[-20deg]"
        />

        {/* Top Subtle Cyan Edge Highlight */}
        <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/70 to-transparent" />

        {/* Live Scroll Progress Laser (Bottom Edge) */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#3B82F6] via-[#38BDF8] to-[#818CF8] shadow-[0_0_10px_#38BDF8]"
        />

        {/* 1. Brand Core Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.45 }}
        >
          <Link href="/" className="group flex items-center gap-2.5">
            <div className="relative flex h-9 w-9 items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-gradient-to-br from-[#38BDF8] to-[#3B82F6] opacity-55 blur-md transition-opacity duration-300 group-hover:opacity-100" />
              <motion.div
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#38BDF8]/50 bg-[#0B1120] font-heading text-base font-black text-white shadow-inner"
              >
                <span className="text-gradient">N</span>
              </motion.div>
            </div>

            <div className="flex flex-col leading-none">
              <span className="font-heading text-sm font-extrabold tracking-[0.18em] text-white transition-colors group-hover:text-[#38BDF8] sm:text-base">
                Nexora
              </span>
              <span className="mt-0.5 flex items-center gap-1 font-mono text-[9px] tracking-[0.22em] text-slate-400">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Technologies
              </span>
            </div>
          </Link>
        </motion.div>

        {/* 2. Desktop Indexed Cyber-Nav */}
        <nav
          onMouseLeave={() => setHoveredPath(null)}
          className="hidden items-center gap-1 md:flex"
        >
          {navLinks.map((link, idx) => {
            const isActive = pathname === link.href;
            const isHovered = hoveredPath === link.href;

            return (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  delay: 0.35 + idx * 0.06,
                  duration: 0.4,
                  ease: "easeOut",
                }}
              >
                <Link
                  href={link.href}
                  onMouseEnter={() => setHoveredPath(link.href)}
                  className={`relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {/* Hover Ghost Pill */}
                  {isHovered && !isActive && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full bg-white/[0.06]"
                    />
                  )}

                  {/* Active Glowing Capsule */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-[#38BDF8]/45 bg-gradient-to-r from-[#3B82F6]/25 to-[#38BDF8]/20 shadow-[0_0_20px_rgba(56,189,248,0.28)]"
                    />
                  )}

                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? "text-[#38BDF8]" : "text-slate-600"
                    }`}
                  >
                    {link.num}
                  </span>
                  <span>{link.name}</span>
                </Link>
              </motion.div>
            );
          })}
        </nav>

        {/* 3. Desktop Command CTA */}
        <motion.div
          initial={{ opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.65, duration: 0.45 }}
          className="hidden items-center gap-2 md:flex"
        >
          <Link
            href="/contact"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#3B82F6] to-[#38BDF8] px-4 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(59,130,246,0.4)] transition-all hover:scale-[1.03] hover:shadow-[0_0_32px_rgba(56,189,248,0.6)]"
          >
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <Terminal className="h-3.5 w-3.5" />
            <span>Init Project</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        {/* 4. Mobile Menu Trigger */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setOpen(!open)}
          className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-[#38BDF8]/50 hover:text-[#38BDF8] md:hidden"
          aria-label="Toggle Menu"
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <X className="h-4 w-4" />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <Menu className="h-4 w-4" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </motion.div>

      {/* Mobile Cyber Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.96 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed top-20 left-4 right-4 z-40 overflow-hidden rounded-3xl border border-[#38BDF8]/25 bg-[#070C17]/95 p-5 shadow-2xl shadow-[#3B82F6]/20 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-1.5">
              {navLinks.map((link, index) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition-all ${
                        isActive
                          ? "border border-[#38BDF8]/35 bg-[#3B82F6]/15 text-white"
                          : "text-slate-300 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#38BDF8]">
                          {link.num}
                        </span>
                        <span>{link.name}</span>
                      </span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#38BDF8] shadow-[0_0_10px_#38BDF8]" />
                      )}
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="mt-3 border-t border-white/10 pt-3"
              >
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#3B82F6] to-[#38BDF8] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#3B82F6]/30"
                >
                  <Terminal className="h-4 w-4" />
                  <span>Init Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}