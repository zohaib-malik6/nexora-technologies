"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  MessageCircle,
  Clock,
  ArrowUpRight,
  Copy,
  Check,
  Loader2,
  AlertCircle,
  Briefcase,
} from "lucide-react";

const servicesList = [
  "Web Development",
  "Mobile App Development",
  "Custom Software & Cloud",
  "AI & Automation",
  "Digital Marketing",
  "Technical SEO & Growth",
  "Headless E-Commerce",
  "UI/UX & Brand Design",
];

const budgetRanges = [
  "< $1,000",
  "$1,000 – $5,000",
  "$5,000 – $15,000",
  "$15,000+",
];

export default function ContactPage() {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Web Development",
  ]);
  const [selectedBudget, setSelectedBudget] = useState("$1,000 – $5,000");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const toggleService = (service: string) => {
    setSelectedServices((prev) => {
      if (prev.includes(service)) {
        return prev.length > 1 ? prev.filter((s) => s !== service) : prev;
      }
      return [...prev, service];
    });
  };

  const servicesSummary = selectedServices.join(", ");

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          service: servicesSummary,
          budget: selectedBudget,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setSubmitted(true);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send message. Please try WhatsApp."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppRedirect = () => {
    const text = `Hi NEXORA Technologies!%0AName: ${formData.name || "Client"}%0AServices: ${servicesSummary}%0ABudget: ${selectedBudget}%0ADetails: ${formData.message || "I would like to discuss a project."}`;
    window.open(`https://wa.me/923420442565?text=${text}`, "_blank");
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
        {/* Executive Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#0B1120]/75 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#38BDF8]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>START A CONVERSATION</span>
          </div>

          <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            Let’s Engineer Your{" "}
            <span className="text-gradient">Next Big Product</span>
          </h1>

          <p className="mt-3.5 text-sm leading-relaxed text-slate-400 sm:text-base">
            Share your project brief below. Our engineering & growth team
            reviews every inquiry directly and responds within 4 hours.
          </p>
        </motion.div>

        {/* Main Split Command Deck */}
        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Left Column: Direct Executive Channels */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-between space-y-4 lg:col-span-5"
          >
            {/* Availability Status Card */}
            <div className="glass-card relative overflow-hidden rounded-2xl p-5">
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#3B82F6] to-[#38BDF8]" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-white">
                    ACCEPTING NEW PROJECTS
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#3B82F6]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#38BDF8]">
                  <Clock className="h-3 w-3" /> &lt; 4h reply
                </span>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                Direct access to senior engineers & growth strategists — no
                middlemen, no generic sales scripts.
              </p>
            </div>

            {/* Direct Phone Lines with 1-Click Copy */}
            <div className="glass-card rounded-2xl p-5">
              <div className="mb-3.5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3B82F6]/20 text-[#38BDF8]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Phone & WhatsApp
                  </p>
                  <p className="text-xs font-medium text-white">
                    Direct Consultation Lines
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                {[
                  { label: "+92 342 0442565", raw: "+923420442565", key: "p1" },
                  { label: "+92 327 0070566", raw: "+923270070566", key: "p2" },
                ].map((num) => (
                  <div
                    key={num.key}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0B1120]/75 px-3.5 py-2.5"
                  >
                    <a
                      href={`tel:${num.raw}`}
                      className="font-mono text-xs text-slate-200 transition-colors hover:text-[#38BDF8] sm:text-sm"
                    >
                      {num.label}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(num.raw, num.key)}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-medium text-slate-300 transition-colors hover:border-[#38BDF8]/40 hover:text-white"
                    >
                      {copiedKey === num.key ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Email Card with 1-Click Copy */}
            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#38BDF8]/20 text-[#38BDF8]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Official Email
                    </p>
                    <a
                      href="mailto:zohaibmalikzm401@gmail.com"
                      className="block truncate text-xs font-medium text-white transition-colors hover:text-[#38BDF8] sm:text-sm"
                    >
                      zohaibmalikzm401@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy("zohaibmalikzm401@gmail.com", "email")
                  }
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[10px] font-medium text-slate-300 transition-colors hover:border-[#38BDF8]/40 hover:text-white"
                >
                  {copiedKey === "email" ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* LinkedIn & Instant WhatsApp Row */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://www.linkedin.com/in/zohaib-malik-125378267"
                target="_blank"
                rel="noopener noreferrer"
                className="group glass-card flex items-center justify-between rounded-2xl p-4 transition-all hover:border-[#38BDF8]/45"
              >
                <div className="flex items-center gap-2.5">
                  <Briefcase className="h-4 w-4 text-[#38BDF8]" />
                  <span className="text-xs font-semibold text-white">
                    LinkedIn
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#38BDF8]" />
              </a>

              <button
                type="button"
                onClick={handleWhatsAppRedirect}
                className="group flex items-center justify-between rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-left transition-all hover:bg-emerald-500/20"
              >
                <div className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-semibold text-emerald-300">
                    WhatsApp
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4 text-emerald-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: Executive Project Brief Console */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#3B82F6] via-[#38BDF8] to-[#6366F1]" />

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-14 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.25)]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h2 className="mt-5 font-heading text-2xl font-extrabold text-white">
                  Project Brief Sent Successfully!
                </h2>
                <p className="mt-2.5 max-w-md text-sm text-slate-400">
                  Thank you, <span className="text-white">{formData.name}</span>
                  . Your{" "}
                  <span className="text-[#38BDF8]">{servicesSummary}</span>{" "}
                  inquiry has been delivered directly to our team’s inbox.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button
                    onClick={handleWhatsAppRedirect}
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-2.5 text-xs font-semibold text-white shadow-lg shadow-emerald-500/25 transition-transform hover:scale-[1.03]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp Now
                  </button>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        company: "",
                        message: "",
                      });
                    }}
                    className="rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    Send Another Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Multi-Select Service Selector */}
                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      1. Select Services
                    </label>
                    <span className="font-mono text-[10px] text-[#38BDF8]">
                      {selectedServices.length} selected
                    </span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {servicesList.map((service) => {
                      const isSelected = selectedServices.includes(service);
                      return (
                        <button
                          type="button"
                          key={service}
                          onClick={() => toggleService(service)}
                          className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                            isSelected
                              ? "bg-gradient-to-r from-[#3B82F6] to-[#38BDF8] text-white shadow-md shadow-[#3B82F6]/30"
                              : "border border-white/10 bg-[#0B1120]/70 text-slate-300 hover:border-[#38BDF8]/40 hover:text-white"
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Budget Selector */}
                <div>
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    2. Estimated Budget
                  </label>
                  <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {budgetRanges.map((budget) => (
                      <button
                        type="button"
                        key={budget}
                        onClick={() => setSelectedBudget(budget)}
                        className={`rounded-xl px-3 py-2 text-xs font-medium transition-all ${
                          selectedBudget === budget
                            ? "border border-[#38BDF8] bg-[#3B82F6]/20 text-[#38BDF8]"
                            : "border border-white/10 bg-[#0B1120]/70 text-slate-300 hover:border-white/25"
                        }`}
                      >
                        {budget}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/10 bg-[#0B1120]/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#38BDF8]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/10 bg-[#0B1120]/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#38BDF8]"
                    />
                  </div>
                </div>

                {/* Phone & Company */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+92 300 0000000"
                      className="w-full rounded-xl border border-white/10 bg-[#0B1120]/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#38BDF8]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Company (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      placeholder="Company name"
                      className="w-full rounded-xl border border-white/10 bg-[#0B1120]/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#38BDF8]"
                    />
                  </div>
                </div>

                {/* Project Details */}
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Project Details *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Briefly describe your goals, key features, and target timeline..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#0B1120]/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#38BDF8]"
                  />
                </div>

                {/* Error Message */}
                {error && (
                  <div className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#38BDF8] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#3B82F6]/30 transition-all hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Brief...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Project Brief
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  );
}