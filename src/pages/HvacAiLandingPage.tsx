import React, { useEffect, useRef, useState } from "react";
import {
  MetricItem,
  ProblemCard,
  FeatureCard,
  StepCard,
  WorkflowStep,
  StatCard,
  RevenueImpactCalculator,
  TiltCard,
  AudioPlayer,
  CalEmbed,
  FaqItem,
} from "../components";

/* ── Scroll-reveal hook ────────────────────────────── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

/* ── Section reveal wrapper ─────────────────────────── */
function Reveal({
  children,
  className = "",
  delay = "",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: string;
}) {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal ${delay} ${className}`}>
      {children}
    </div>
  );
}

/* ── Section label ──────────────────────────────────── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-orange-500/8 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300 mb-4">
      <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
      {children}
    </p>
  );
}

/* ── Floating badge ─────────────────────────────────── */
function FloatingBadge({
  children,
  className = "",
  delay = "0s",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: string;
}) {
  return (
    <div
      className={`absolute hidden lg:flex items-center gap-2 glass rounded-2xl px-4 py-2.5 text-xs font-medium text-slate-200 shadow-xl ${className}`}
      style={{ animation: `float 6s ease-in-out infinite`, animationDelay: delay }}
    >
      {children}
    </div>
  );
}

export function HvacAiLandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#020817] text-slate-50">
      {/* ════ NAVBAR ════════════════════════════════════════ */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/5 bg-[#020817]/85 backdrop-blur-2xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/30 to-amber-500/20 border border-orange-500/25 text-amber-300 font-bold text-sm shadow-orange-glow">
              HV
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-bold tracking-tight text-slate-100">HVAC AI Receptionist</span>
              <span className="text-[10px] text-slate-500">24/7 Call Handling</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
            {[
              ["#hero", "Home"],
              ["#impact", "Revenue Impact"],
              ["#how-it-works", "How It Works"],
              ["#ecosystem", "Features"],
              ["#about", "About"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="hover:text-amber-300 transition-colors duration-200">
                {label}
              </a>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#book-demo"
              className="hidden sm:inline-flex items-center rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105 transition-all duration-200"
            >
              Book Demo
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2 group"
              aria-label="Menu"
            >
              <span className={`block h-0.5 w-6 bg-slate-400 transition-all duration-300 group-hover:bg-amber-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 w-6 bg-slate-400 transition-all duration-300 group-hover:bg-amber-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-6 bg-slate-400 transition-all duration-300 group-hover:bg-amber-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <div
          className={`md:hidden glass border-t border-white/5 transition-all duration-300 overflow-hidden ${
            menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col gap-1 px-4 py-4">
            {[
              ["#hero", "Home"],
              ["#impact", "Revenue Impact"],
              ["#how-it-works", "How It Works"],
              ["#ecosystem", "Features"],
              ["#about", "About"],
              ["#book-demo", "Book Demo"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm text-slate-300 hover:bg-orange-500/10 hover:text-amber-300 transition-all duration-200"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {/* ════ HERO ══════════════════════════════════════════ */}
        <section
          id="hero"
          className="relative min-h-[100dvh] flex flex-col items-center overflow-hidden pt-16 bg-[#020817]"
        >
          {/* Background Image Banner */}
          <div className="absolute inset-0 z-0">
            <img 
              src="/hero-banner.png" 
              alt="HVAC Technician Team" 
              className="w-full h-full object-cover opacity-40 mix-blend-overlay"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#020817]/40 via-[#020817]/60 to-[#020817]" />
            <div className="absolute inset-0 bg-grid opacity-30" />
          </div>

          {/* Elegant ambient glow for a clean professional look */}
          <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-b from-orange-500/20 to-transparent opacity-50 blur-3xl rounded-full z-0" />
          <div className="pointer-events-none absolute right-0 top-1/4 w-[500px] h-[500px] bg-amber-500/20 blur-[120px] rounded-full z-0" />

          {/* Clean, spacious content area */}
          <div className="relative z-10 w-full mx-auto max-w-4xl px-4 flex-1 flex flex-col justify-center text-center sm:px-6 py-8">

            <div className="relative z-10">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-400 live-dot" />
                  HVAC AI Receptionist for Service Teams
                </span>
              </Reveal>

              <Reveal className="mt-8">
                <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
                  <span className="block text-slate-100">Stop Losing HVAC Work</span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-400 mt-2">
                    to Missed Calls
                  </span>
                </h1>
              </Reveal>

              <Reveal className="mt-8 max-w-2xl mx-auto" delay="delay-100">
                <p className="text-lg text-slate-400 leading-relaxed">
                  Let an always-on AI receptionist answer, qualify, and book every heating and
                  cooling job while your techs stay focused on the work.
                </p>
              </Reveal>

              <Reveal className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center" delay="delay-200">
                <a
                  href="#book-demo"
                  className="inline-flex items-center justify-center rounded-xl bg-orange-500 hover:bg-orange-400 px-8 py-4 text-base font-bold text-[#020817] shadow-lg shadow-orange-500/20 transition-all duration-200"
                >
                  Book Your HVAC Demo →
                </a>
                <a
                  href="#voice-demo"
                  className="inline-flex items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 px-8 py-4 text-base font-semibold text-slate-200 transition-all duration-200"
                >
                  🎧 Hear It In Action
                </a>
              </Reveal>

              <Reveal delay="delay-300">
                <p className="mt-6 text-sm text-slate-500 font-medium">
                  Same phone number &middot; Same tools &middot; No new hardware
                </p>
                <p className="mt-3 text-xs text-slate-600 font-medium">
                  ✓ Small setup fee &nbsp;&middot;&nbsp; ✓ Free pilot available &nbsp;&middot;&nbsp; ✓ Cancel anytime
                </p>
              </Reveal>
            </div>
          </div>

          {/* Metrics strip - using mt-auto to stay at bottom without overflowing content */}
          <div className="relative z-20 w-full border-t border-white/5 bg-[#020817]/70 backdrop-blur-xl mt-auto">
            <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 px-4 py-5 sm:grid-cols-4 sm:px-6 lg:px-8">
              {[
                { label: "Availability", value: "24/7" },
                { label: "Response Time", value: "< 2 sec" },
                { label: "Calls Answered", value: "100%" },
                { label: "CRMs Connected", value: "Jobber, ServiceTitan +" },
              ].map((m) => (
                <TiltCard key={m.label} className="rounded-2xl glass p-4">
                  <MetricItem label={m.label} value={m.value} />
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* ════ VOICE DEMO ════════════════════════════════════ */}
        <section id="voice-demo" className="border-b border-white/5 bg-[#030b1a]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <Reveal className="mb-8 flex items-center justify-between gap-4 flex-wrap">
              <div>
                <SectionLabel>Live Voice Demo</SectionLabel>
                <h2 className="text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl">
                  Listen to Your HVAC AI Receptionist
                </h2>
                <p className="mt-2 max-w-xl text-sm text-slate-400">
                  Hear exactly how your AI handles real HVAC calls — naturally and professionally.
                </p>
              </div>
              <a
                href="#book-demo"
                className="rounded-full border border-orange-500/30 px-5 py-2 text-xs font-semibold text-amber-300 hover:bg-orange-500/10 transition-all duration-200"
              >
                Talk to Sales After Listening
              </a>
            </Reveal>

            <Reveal delay="delay-100">
              <AudioPlayer />
            </Reveal>
          </div>
        </section>

        {/* ════ REVENUE IMPACT ════════════════════════════════ */}
        <section id="impact" className="border-b border-white/5 bg-[#020817]">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
              {/* Left: calculator */}
              <div>
                <Reveal>
                  <SectionLabel>Revenue Impact</SectionLabel>
                  <h2 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
                    See what missed calls cost every month.
                  </h2>
                  <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                    Estimate the revenue that slips away when no one can answer during installs,
                    tune-ups, and after-hours emergencies.
                  </p>
                </Reveal>
                <Reveal delay="delay-100">
                  <RevenueImpactCalculator />
                </Reveal>
              </div>

              {/* Right: problem cards */}
              <div>
                <Reveal>
                  <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500 mb-3">
                    The Hidden HVAC Revenue Leak
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    When the phone rings during a rooftop unit install or a furnace swap, your team
                    can't pause to pick up. Most homeowners simply call the next HVAC company on the
                    list—and that job is gone for good.
                  </p>
                </Reveal>
                <div className="flex flex-col gap-4">
                  {[
                    {
                      title: "Emergency calls lost",
                      description: "No answer on no-heat / no-cool calls means high-ticket jobs go to competitors.",
                    },
                    {
                      title: "Ad spend wasted",
                      description: "Campaigns drive calls you never pick up, turning your marketing budget into sunk cost.",
                    },
                    {
                      title: "The 8:00 PM Emergency Call",
                      description: "Stop missing high-ticket emergency calls when you're at home with your family. Wake up to booked jobs instead.",
                    },
                  ].map((p, i) => (
                    <Reveal key={p.title} delay={`delay-${(i + 1) * 100}` as any}>
                      <ProblemCard title={p.title} description={p.description} />
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════ BENEFITS ══════════════════════════════════════ */}
        <section className="border-b border-white/5 bg-[#030b1a]">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal className="mb-12 max-w-2xl">
              <SectionLabel>Why AI</SectionLabel>
              <h2 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
                A receptionist built for HVAC work hours, not office hours.
              </h2>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                Always available, always polite, and always logging every detail—without adding
                another person to payroll.
              </p>
            </Reveal>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Lower cost than a full-time hire",
                  description: "Handle HVAC call volume at a fraction of the cost of an in-house receptionist.",
                  accent: "cyan",
                },
                {
                  title: "No downtime or missed shifts",
                  description: "Covers nights, weekends, holidays, and peak-season spikes without burnout.",
                  accent: "indigo",
                },
                {
                  title: "Remembers every HVAC detail",
                  description: "Captures system types, age, filters, and notes your techs need before they roll.",
                  accent: "emerald",
                },
              ].map((f, i) => (
                <Reveal key={f.title} delay={`delay-${i * 100}` as any}>
                  <TiltCard>
                    <FeatureCard title={f.title} description={f.description} accent={f.accent} />
                  </TiltCard>
                </Reveal>
              ))}
            </div>

            {/* HVAC teams strip */}
            <Reveal className="mt-8 pt-6 border-t border-white/5">
              <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-slate-500 mb-4">
                HVAC Teams We Support
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Residential HVAC", "Commercial HVAC", "24/7 Emergency",
                  "Maintenance Agreements", "New Construction", "Light Commercial",
                  "Multi-Family", "Ductless / Mini-Split",
                ].map((label) => (
                  <span
                    key={label}
                    className="rounded-full border border-slate-700 bg-slate-900/60 px-4 py-1.5 text-xs text-slate-300 hover:border-orange-500/40 hover:text-amber-300 transition-all duration-200 cursor-default"
                  >
                    {label}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ════ HOW IT WORKS ══════════════════════════════════ */}
        <section id="how-it-works" className="border-b border-white/5 bg-[#020817]">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <Reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <SectionLabel>Onboarding</SectionLabel>
                <h2 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
                  Go live in days, not months.
                </h2>
                <p className="mt-3 max-w-xl text-sm text-slate-400 leading-relaxed">
                  We handle the heavy lifting. You keep running calls. Simply forward your HVAC
                  lines, and the AI handles the rest.
                </p>
              </div>
              <p className="text-xs text-slate-600 whitespace-nowrap">
                Zero new hardware. Works with your existing tools.
              </p>
            </Reveal>

            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  number: "01",
                  title: "Listen & learn from your calls",
                  description: "We review how your CSRs handle HVAC calls and capture the language your customers use.",
                },
                {
                  number: "02",
                  title: "Connect to your HVAC stack",
                  description: "We integrate with your scheduling, calendars, and CRM to log and book jobs automatically.",
                },
                {
                  number: "03",
                  title: "Forward calls & monitor",
                  description: "Forward your missed or all calls to your AI receptionist and track performance from day one.",
                },
              ].map((s, i) => (
                <Reveal key={s.number} delay={`delay-${i * 100}` as any}>
                  <StepCard number={s.number} title={s.title} description={s.description} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ════ LIVE ACTIVITY ═════════════════════════════════ */}
        <section className="border-b border-white/5 bg-[#030b1a]">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <SectionLabel>Real Time</SectionLabel>
                <h2 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
                  Watch HVAC revenue protected in real time.
                </h2>
                <p className="mt-3 max-w-xl text-sm text-slate-400">
                  See how the AI picks up, qualifies, and books heating and cooling jobs.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-amber-300 font-medium">
                <span className="h-2 w-2 rounded-full bg-orange-400 live-dot" />
                Live activity feed
              </div>
            </Reveal>

            <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
              <Reveal>
                <TiltCard className="rounded-2xl glass p-5">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
                    <span className="font-medium">HVAC AI Call Log (sample)</span>
                    <span className="rounded-full bg-slate-800/80 px-2.5 py-1 border border-slate-700">Today</span>
                  </div>
                  <div className="overflow-hidden rounded-xl border border-white/5 bg-slate-950/50">
                    <div className="grid grid-cols-[1.2fr,1fr,1.4fr,0.8fr] border-b border-white/5 bg-slate-900/60 px-4 py-3 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                      <span>Time</span>
                      <span>Call Type</span>
                      <span>Action</span>
                      <span>Saved</span>
                    </div>
                    {[
                      { time: "07:42 PM", type: "No-cool emergency", action: "Booked same-day slot", saved: "$1,250" },
                      { time: "05:18 PM", type: "Spring tune-up", action: "Booked maintenance visit", saved: "$220" },
                      { time: "02:03 PM", type: "New system quote", action: "Comfort advisor appt", saved: "$4,800" },
                    ].map((row, idx) => (
                      <div
                        key={row.time}
                        className={`row-in grid grid-cols-[1.2fr,1fr,1.4fr,0.8fr] px-4 py-3 text-xs transition-colors hover:bg-slate-800/30 ${
                          idx % 2 === 0 ? "bg-transparent" : "bg-slate-950/30"
                        }`}
                        style={{ animationDelay: `${idx * 0.15}s` }}
                      >
                        <span className="text-slate-300 font-mono">{row.time}</span>
                        <span className="text-slate-400">{row.type}</span>
                        <span className="text-slate-300">{row.action}</span>
                        <span className="text-amber-300 font-semibold">{row.saved}</span>
                      </div>
                    ))}
                  </div>
                </TiltCard>
              </Reveal>

              <Reveal delay="delay-200">
                <TiltCard className="flex h-full flex-col justify-between rounded-xl glass p-6 min-h-[220px]">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-400">Session Total</p>
                    <p className="mt-3 text-4xl font-black text-slate-100">$6,270</p>
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                      Estimated revenue recovered from calls the AI answered instead of voicemail.
                    </p>
                  </div>
                  <div className="mt-6 space-y-2 text-xs text-slate-300">
                    <p className="flex items-center gap-2"><span className="text-emerald-400">✓</span> 100% of after-hours calls answered</p>
                    <p className="flex items-center gap-2"><span className="text-emerald-400">✓</span> 0 jobs lost to voicemail this session</p>
                  </div>
                </TiltCard>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ════ ECOSYSTEM ═════════════════════════════════════ */}
        <section id="ecosystem" className="border-b border-white/5 bg-[#020817]">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal className="mb-12 text-center">
              <SectionLabel>The HVAC Ecosystem</SectionLabel>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
                Complete Automation for Your Front Office
              </h2>
              <p className="mt-3 max-w-2xl mx-auto text-sm text-slate-400">
                Not just a voicemail replacement. A coordinated set of tools that answers, books,
                logs, and filters every HVAC call.
              </p>
            </Reveal>

            <div className="grid gap-5 md:grid-cols-3">
              {[
                { title: "AI voice receptionist", description: "Handles HVAC-specific questions, availability checks, and booking flows in natural language.", accent: "cyan" },
                { title: "Calendar sync", description: "Reads your techs' availability in real time and books jobs into the right time windows.", accent: "indigo" },
                { title: "Instant HVAC FAQs", description: "Answers questions about filters, brands, warranties, service areas, and more.", accent: "emerald" },
                { title: "CRM & dispatch logging", description: "Pushes caller details, job types, and notes into your HVAC CRM or dispatch board.", accent: "cyan" },
                { title: "Spam & sales call filtering", description: "Screens out robocalls and sales pitches, so your team only sees real HVAC customers.", accent: "indigo" },
                { title: "Performance analytics", description: "Tracks saved jobs, call volume, booking rate, and revenue attributed to the AI.", accent: "emerald" },
              ].map((f, i) => (
                <Reveal key={f.title} delay={`delay-${(i % 3) * 100}` as any}>
                  <TiltCard>
                    <FeatureCard title={f.title} description={f.description} accent={f.accent} />
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ════ WORKFLOW ══════════════════════════════════════ */}
        <section className="border-b border-white/5 bg-[#030b1a]">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <Reveal className="mb-12 max-w-2xl">
              <SectionLabel>Call Flow</SectionLabel>
              <h2 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
                From ringing phone to booked HVAC job in four steps.
              </h2>
              <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                The AI receptionist fits directly into how your HVAC team works today—no new apps
                for techs to learn.
              </p>
            </Reveal>

            <div className="relative mx-auto max-w-3xl">
              {/* Clean minimal connector line */}
              <svg
                className="pointer-events-none absolute left-5 top-0 h-full w-10 text-white/10"
                viewBox="0 0 40 480"
                preserveAspectRatio="none"
              >
                <path
                  d="M20 0 C 5 60, 35 120, 20 180 C 5 240, 35 300, 20 360 C 5 420, 35 460, 20 480"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinecap="round"
                  strokeDasharray="4 8"
                />
              </svg>

              <div className="space-y-5">
                {[
                  { step: "01", title: "Customer calls your number", description: "A homeowner or property manager dials your main HVAC line for help." },
                  { step: "02", title: "AI receptionist answers", description: "The AI picks up immediately, gathers job details, and qualifies the request." },
                  { step: "03", title: "Job logged in your tools", description: "Caller info and job type are stored in your CRM or dispatch board automatically." },
                  { step: "04", title: "Visit booked on calendar", description: "The AI books according to your rules, sends confirmations, and your techs just show up." },
                ].map((w, i) => (
                  <Reveal key={w.step} delay={`delay-${i * 100}` as any}>
                    <div className="relative flex gap-5 group">
                      <div className="relative flex w-10 flex-shrink-0 justify-center">
                        <span className="absolute left-1/2 top-5 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-slate-800 border-2 border-slate-700 transition-all duration-300 group-hover:bg-slate-300 group-hover:border-slate-300" />
                      </div>
                      <WorkflowStep
                        className="flex-1 transition-all duration-300"
                        step={w.step}
                        title={w.title}
                        description={w.description}
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ════ TECH STACK ════════════════════════════════════ */}
        <section className="border-b border-white/5 bg-[#020817] overflow-hidden">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <Reveal className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mb-8">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-slate-600">Under the Hood</h3>
                <p className="mt-1 text-lg font-bold text-slate-100">Built on proven AI and automation tools.</p>
              </div>
            </Reveal>

            {/* Marquee ticker */}
            <div className="relative h-12 overflow-hidden">
              <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#020817] to-transparent z-10 pointer-events-none" />
              <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#020817] to-transparent z-10 pointer-events-none" />
              <div className="ticker-track flex items-center gap-4 whitespace-nowrap h-full">
                {[
                  "ServiceTitan", "OpenAI", "Realtime Voice APIs", "Jobber",
                  "Google Calendar", "Housecall Pro", "Zapier / n8n", "Twilio",
                  "ServiceTitan", "OpenAI", "Realtime Voice APIs", "Jobber",
                  "Google Calendar", "Housecall Pro", "Zapier / n8n", "Twilio",
                ].map((item, i) => (
                  <span
                    key={i}
                    className="rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs text-slate-300 hover:border-orange-500/40 hover:text-amber-300 transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ════ ABOUT ═════════════════════════════════════════ */}
        <section id="about" className="border-b border-white/5 bg-[#030b1a]">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[1.5fr,1fr] lg:items-start">
              <div>
                <Reveal>
                  <SectionLabel>About</SectionLabel>
                  <h2 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
                    Built by engineers who understand service businesses like HVAC.
                  </h2>
                  <p className="mt-4 text-sm text-slate-400 leading-relaxed">
                    We've worked with field service teams long enough to know that every missed call
                    is a lost opportunity. This product is designed to keep your crews booked without
                    adding office headcount.
                  </p>
                </Reveal>

                <Reveal delay="delay-100" className="mt-8 overflow-hidden rounded-2xl border border-white/10 relative h-64 sm:h-80 shadow-2xl shadow-orange-500/5 group">
                  <img src="/hvac-tech.png" alt="HVAC Technician checking dispatch app" className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030b1a] via-[#030b1a]/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500/20 text-orange-400 backdrop-blur-md border border-orange-500/30 text-lg">⚡</span>
                    <p className="font-semibold text-slate-100 text-sm tracking-wide">Direct integration with ServiceTitan, Jobber, and Housecall Pro.</p>
                  </div>
                </Reveal>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    {
                      label: "PRODUCT & ENGINEERING",
                      title: "Lead AI Architect",
                      body: "Designs the call flows, integrations, and reliability systems that keep your phones covered.",
                      icon: "🤖",
                    },
                    {
                      label: "CUSTOMER SUCCESS",
                      title: "HVAC Growth Partner",
                      body: "Works directly with your office manager and dispatcher to tailor the system to your HVAC processes.",
                      icon: "🤝",
                    },
                  ].map((card) => (
                    <Reveal key={card.title}>
                      <TiltCard className="glass rounded-2xl p-5 flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{card.icon}</span>
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{card.label}</p>
                            <p className="text-sm font-semibold text-slate-100">{card.title}</p>
                          </div>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">{card.body}</p>
                      </TiltCard>
                    </Reveal>
                  ))}
                </div>
              </div>

              {/* Pricing / trust block */}
              <Reveal delay="delay-200">
                <div className="glass rounded-2xl p-6 space-y-5">
                  <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">Simple Pricing</h3>
                  <div className="space-y-4">
                    <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-4">
                      <p className="text-sm font-bold text-slate-100">Free Pilot</p>
                      <p className="mt-1 text-xs text-slate-400 leading-relaxed">Try it on your real calls for 2 weeks — small one-time setup fee, no ongoing commitment.</p>
                      <p className="mt-2 text-[11px] font-semibold text-amber-300 uppercase tracking-wide">✓ No monthly fee during pilot</p>
                    </div>
                    <div className="rounded-xl border border-slate-700/50 bg-slate-900/40 p-4">
                      <p className="text-sm font-bold text-slate-100">Pay-Per-Result</p>
                      <p className="mt-1 text-xs text-slate-400 leading-relaxed">Only pay when the AI successfully books a job. Zero wasted spend.</p>
                      <p className="mt-2 text-[11px] font-semibold text-emerald-400 uppercase tracking-wide">✓ Cancel anytime</p>
                    </div>
                    <p className="text-center text-[11px] text-slate-600 pt-1">Flat monthly plans also available — ask during your demo.</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ════ FAQ ═══════════════════════════════════════════ */}
        <section id="faq" className="border-b border-white/5 bg-[#030b1a]">
          <div className="mx-auto max-w-4xl px-4 py-24 sm:px-6 lg:px-8">
            <Reveal className="mb-12 text-center">
              <SectionLabel>Common Questions</SectionLabel>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </Reveal>

            <Reveal className="rounded-2xl glass p-8">
              <div className="flex flex-col">
                <FaqItem
                  question="Does the AI integrate with ServiceTitan or Housecall Pro?"
                  answer="Yes. We integrate directly into the major HVAC CRMs. When the AI receptionist answers a call, it automatically logs the caller's details, categorizes the job type (e.g., Tune-up vs. No-cool), and pushes the notes directly into your dispatch board."
                />
                <FaqItem
                  question="Will the AI sound like a robotic answering machine?"
                  answer="Not at all. We use ultra-low latency, conversational AI models that sound completely natural and human-like. The AI uses conversational fillers, polite pauses, and intelligent routing, ensuring your customers feel heard and valued. Listen to the audio demo above for proof."
                />
                <FaqItem
                  question="What happens if a customer asks a complex technical question?"
                  answer="The AI is trained to handle standard front-desk questions (booking, hours, service areas, ETA). If a caller asks a complex diagnostic question, the AI politely informs them that it will take a message and immediately flags the call for a senior technician or comfort advisor to return."
                />
                <FaqItem
                  question="Does it replace my current office staff?"
                  answer="No, it supercharges them. Your staff can focus on high-value tasks like outbound sales, dispatching, and customer retention without constantly being interrupted by 'Are you open today?' or spam calls. It acts as their ultimate backup during peak rushes and after-hours."
                />
                <FaqItem
                  question="How quickly can we go live?"
                  answer="We handle all the heavy lifting. Once we have a 30-minute onboarding call to capture your business rules, service areas, and calendar availability, we can typically have your AI receptionist live and taking calls within 3 to 5 business days."
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ════ CTA ═══════════════════════════════════════════ */}
        <section id="book-demo" className="relative overflow-hidden bg-[#020817]">
          {/* Background gradient */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-orange-500/12 to-amber-500/12 blur-[80px]" />
          </div>

          <div className="relative mx-auto max-w-5xl px-4 py-24 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <Reveal>
                <SectionLabel>Get Started</SectionLabel>
                <h2 className="text-4xl font-extrabold tracking-tight text-slate-100 sm:text-5xl">
                  Ready to let AI answer your next HVAC call?
                </h2>
                <p className="mt-4 text-base text-slate-400 leading-relaxed">
                  Pick a time for a live walkthrough. We'll show you how the AI receptionist handles
                  real HVAC calls end-to-end.
                </p>
              </Reveal>

              <Reveal className="mt-8 flex flex-col sm:flex-row gap-4 justify-center" delay="delay-100">
                <a
                  href="#"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-10 py-4 text-base font-bold text-white shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105 transition-all duration-200"
                >
                  Schedule My HVAC Demo
                </a>
              </Reveal>

              <Reveal delay="delay-200">
                <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 rounded-full border border-white/8 bg-white/4 px-6 py-2.5 text-xs text-slate-400">
                  <span className="flex items-center gap-1.5"><span className="text-emerald-400 font-bold">✓</span> Free 2-week pilot</span>
                  <span className="hidden sm:block text-slate-700">|</span>
                  <span className="flex items-center gap-1.5"><span className="text-emerald-400 font-bold">✓</span> Pay-per-result option</span>
                  <span className="hidden sm:block text-slate-700">|</span>
                  <span className="flex items-center gap-1.5"><span className="text-emerald-400 font-bold">✓</span> Small setup fee · Cancel anytime</span>
                </div>
              </Reveal>
            </div>

            <Reveal className="mt-10 w-full" delay="delay-300">
              <CalEmbed />
            </Reveal>
          </div>
        </section>

        {/* ════ PRE-FOOTER CTA BAND ════════════════════════════ */}
        <div className="border-t border-white/5 bg-[#030b1a]">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-sm font-semibold text-slate-100">Still have questions?</p>
              <p className="text-xs text-slate-500 mt-1">We're a message away — no sales pressure, just a real conversation.</p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/923044678811"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#25D366]/30 bg-[#25D366]/10 px-5 py-2 text-sm font-semibold text-[#25D366] hover:bg-[#25D366]/20 transition-all duration-200"
              >
                💬 WhatsApp Us
              </a>
              <a
                href="#book-demo"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2 text-sm font-semibold text-white hover:scale-105 transition-all duration-200"
              >
                Book Demo
              </a>
            </div>
          </div>
        </div>

        {/* ════ FOOTER ════════════════════════════════════════ */}
        <footer className="border-t border-white/5 bg-[#020817]">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500/30 to-amber-500/20 border border-orange-500/25 text-amber-300 font-bold text-xs">
                  HV
                </div>
                <span className="text-sm font-semibold text-slate-300">HVAC AI Receptionist</span>
              </div>
              <nav className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-600">
                {["Privacy Policy", "Terms of Service", "Contact"].map((link) => (
                  <a key={link} href="#" className="hover:text-orange-400 transition-colors">
                    {link}
                  </a>
                ))}
              </nav>
              <p className="text-xs text-slate-700">
                © {new Date().getFullYear()} HVAC AI Receptionist. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </main>

      {/* ════ WHATSAPP FLOATING BUTTON ══════════════════════ */}
      <a
        href="https://wa.me/923044678811"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group fixed bottom-6 right-6 z-50 flex items-center gap-3"
      >
        {/* Tooltip */}
        <span className="pointer-events-none invisible max-w-[160px] rounded-xl bg-[#075E54] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:opacity-100">
          Chat on WhatsApp
        </span>

        {/* Button */}
        <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_4px_24px_rgba(37,211,102,0.5)] transition-all duration-200 hover:scale-110 hover:shadow-[0_4px_32px_rgba(37,211,102,0.7)]">
          {/* Pulse ring */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping" />
          {/* WhatsApp SVG icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            className="relative h-7 w-7 fill-white"
          >
            <path d="M16 0C7.164 0 0 7.163 0 16c0 2.822.736 5.477 2.027 7.785L0 32l8.426-2.01A15.93 15.93 0 0 0 16 32c8.836 0 16-7.163 16-16S24.836 0 16 0zm0 29.333a13.28 13.28 0 0 1-6.79-1.862l-.486-.29-5.003 1.194 1.238-4.874-.317-.5A13.267 13.267 0 0 1 2.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.27-9.878c-.398-.199-2.354-1.161-2.718-1.294-.364-.133-.629-.199-.894.199-.265.398-1.029 1.294-1.26 1.559-.232.265-.464.298-.862.1-.398-.2-1.681-.619-3.203-1.976-1.184-1.056-1.983-2.36-2.215-2.758-.232-.398-.025-.613.175-.811.179-.179.398-.464.597-.696.2-.232.265-.398.398-.663.133-.265.066-.497-.033-.696-.1-.199-.894-2.155-1.225-2.95-.322-.775-.65-.67-.894-.683-.232-.013-.497-.016-.762-.016s-.696.1-.894.298c-.398.398-1.524 1.49-1.524 3.63 0 2.14 1.559 4.21 1.778 4.508.218.298 3.07 4.69 7.44 6.577 1.039.449 1.85.717 2.483.918.043.013.084.025.126.036.597.18 1.14.154 1.57.094.479-.067 1.473-.602 1.68-1.182.208-.58.208-1.077.146-1.182-.062-.1-.265-.165-.563-.265z" />
          </svg>
        </div>
      </a>
    </div>
  );
}
