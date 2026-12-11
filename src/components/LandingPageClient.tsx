"use client";

import { useState } from "react";
import {
  ArrowRight,
  BellRing,
  Building2,
  CheckCircle2,
  ClipboardList,
  Cpu,
  LayoutDashboard,
  Link2,
  Lock,
  Mail,
  MessageCircle,
  Radio,
  ScanEye,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { CleanSphereLogo } from "@/components/CleanSphereLogo";
import { CctvComparisonHero } from "@/components/CctvComparisonHero";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { PrivacyPolicyModal } from "@/components/PrivacyPolicyModal";
import type { UseCaseOption } from "@/lib/lead-schema";

const COMPATIBLE_BRANDS = [
  "HIKVISION",
  "DAHUA",
  "CP PLUS",
  "AXIS",
  "UNIVIEW",
  "ONVIF / RTSP",
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "Share Camera Specs",
    description:
      "Tell us your current camera brand/count and what incidents you want to detect.",
    deliverable: "4-hr compatibility report",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Remote Stream Integration",
    description:
      "Our team connects securely to your existing RTSP/NVR feed with zero downtime.",
    deliverable: "Encrypted setup • Zero rewiring",
    icon: Link2,
  },
  {
    number: "03",
    title: "Go Live with AI Alerts",
    description:
      "Start receiving automated, actionable alerts and compliance reports within 24 hours.",
    deliverable: "24/7 WhatsApp & web alerts",
    icon: Radio,
  },
] as const;

const AUDIT_BENEFITS = [
  "Compatibility check for Hikvision, Dahua, CP Plus, Axis & ONVIF NVRs",
  "Detection feasibility estimate based on your camera angles & lighting",
  "Transparent per-camera software quote with ₹0 hardware CapEx",
  "Optional rapid pilot demonstration on 1–2 existing camera feeds",
] as const;

export function LandingPageClient() {
  const [selectedUseCase, setSelectedUseCase] = useState<string>("");
  const [focusSignal, setFocusSignal] = useState<number>(0);
  const [privacyOpen, setPrivacyOpen] = useState<boolean>(false);

  const scrollToLeadForm = (useCase?: UseCaseOption) => {
    if (useCase) {
      setSelectedUseCase(useCase);
    }
    const target = document.getElementById("lead-audit-form");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setFocusSignal((count) => count + 1);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900">
      {/* A. Minimalist Sticky Header (Zero Distracting External Nav Links) */}
      <header className="sticky top-0 z-40 h-16 sm:h-[72px] border-b border-slate-200/80 bg-white/92 backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 lg:px-8">
          <a
            href="#top"
            aria-label="CleanSphere Innovations home"
            className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded-lg"
          >
            <CleanSphereLogo variant="light" size="md" />
          </a>

          <button
            type="button"
            onClick={() => scrollToLeadForm()}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-sky-600 to-emerald-600 px-3 py-2 sm:px-5 sm:py-2.5 text-[11px] tracking-tight sm:text-[14px] sm:tracking-normal font-bold text-white shadow-lg shadow-sky-600/20 transition hover:from-sky-700 hover:to-emerald-700 hover:shadow-sky-600/35 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Check Camera Compatibility</span>
            <ArrowRight className="hidden sm:inline h-4 w-4 shrink-0" />
          </button>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* B. Hero Section (Above the Fold) */}
        <section className="relative overflow-hidden bg-white pb-14 pt-9 sm:pb-20 sm:pt-12 lg:pb-22 lg:pt-14">
          {/* CleanSphere signature radial glow + faint engineering grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(920px_440px_at_88%_-8%,rgba(14,165,233,0.14),transparent),radial-gradient(720px_380px_at_0%_12%,rgba(16,185,129,0.12),transparent)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_0.8px,transparent_0.8px)] [background-size:24px_24px] opacity-35 [mask-image:linear-gradient(to_bottom,white_40%,transparent)]"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
              {/* Left Copy Column */}
              <div className="lg:col-span-5">
                <div className="inline-flex max-w-full items-center gap-1.5 sm:gap-2 rounded-full border border-sky-200/90 bg-sky-50/90 px-3 py-1.5 sm:px-3.5 text-[9.5px] sm:text-[11px] font-bold tracking-[0.04em] sm:tracking-[0.08em] uppercase text-sky-800 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span>Software-Only AI Upgrade • Zero New Hardware</span>
                </div>

                <h1 className="mt-5 font-display text-[34px] leading-[1.08] font-extrabold tracking-tight text-slate-900 sm:text-[44px] xl:text-[48px]">
                  Is Your Existing CCTV Ready for{" "}
                  <span className="bg-gradient-to-r from-sky-600 via-sky-500 to-emerald-500 bg-clip-text text-transparent">
                    Real-Time AI Alerts?
                  </span>
                </h1>

                <p className="mt-4 text-[15.5px] leading-[1.65] text-slate-600 sm:text-[16.5px]">
                  Turn your standard IP cameras and NVR/DVR setup into an
                  intelligent, 24/7 automated monitoring system. Detect
                  littering, unauthorized entry, safety violations, and
                  operational anomalies instantly—without replacing a single
                  camera.
                </p>

                <div className="mt-7 flex flex-col items-start gap-3.5">
                  <button
                    type="button"
                    onClick={() => scrollToLeadForm()}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-sky-600 to-emerald-600 px-7 py-4 text-[15px] font-bold text-white shadow-xl shadow-sky-600/25 transition hover:from-sky-700 hover:to-emerald-700 hover:shadow-sky-600/40 hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>Book a Free Compatibility Audit &amp; Demo</span>
                    <ArrowRight className="h-4.5 w-4.5 shrink-0" />
                  </button>

                  <p className="flex items-start gap-2 text-[13px] font-medium leading-snug text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>
                      Works with Hikvision, Dahua, CP Plus &amp; ONVIF cameras •
                      Deploys in 24 hours
                    </span>
                  </p>
                </div>

                {/* Compact Compatible Camera Ecosystem Strip */}
                <div className="mt-8 border-t border-slate-200/80 pt-5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                    Plug-and-Play RTSP / ONVIF Support
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">
                    {COMPATIBLE_BRANDS.map((brand) => (
                      <span
                        key={brand}
                        className="font-mono text-[11.5px] font-bold tracking-wider text-slate-500/90"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Interactive Before/After AI CCTV Console */}
              <div className="lg:col-span-7">
                <CctvComparisonHero
                  onSelectScenarioUseCase={(useCase) => scrollToLeadForm(useCase)}
                />
              </div>
            </div>
          </div>
        </section>

        {/* C. Core Value Propositions (3-Column Grid + Architecture Flow) */}
        <section className="border-y border-slate-200/80 bg-[#f8fafc] py-18 sm:py-22 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-sky-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Why CleanSphere AI
              </p>
              <h2 className="mt-3.5 font-display text-[28px] sm:text-[36px] font-extrabold leading-[1.15] tracking-tight text-slate-900">
                Upgrade Surveillance Intelligence.{" "}
                <span className="bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent">
                  Keep Every Camera.
                </span>
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600">
                Eliminate passive footage reviews and heavy hardware budgets
                with CleanSphere&rsquo;s TOMS &amp; AI CCTV analytics platform.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
              {/* Card 1: Zero Hardware CapEx */}
              <article className="group flex flex-col rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg hover:shadow-sky-900/[0.06]">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-50 to-emerald-50 border border-sky-100 text-sky-700 transition group-hover:from-sky-600 group-hover:to-emerald-600 group-hover:text-white group-hover:border-transparent">
                    <Wallet className="h-5.5 w-5.5" />
                  </div>
                  <span className="rounded-full bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-700">
                    ₹0 HARDWARE
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[20px] font-bold tracking-tight text-slate-900">
                  Zero Hardware CapEx
                </h3>
                <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-slate-600">
                  Integrate directly with your existing RTSP/ONVIF camera
                  streams. No Raspberry Pis, edge boxes, or camera replacements
                  required.
                </p>
                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4 text-[12px] font-medium text-slate-600">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1">
                    <Cpu className="h-3.5 w-3.5 text-sky-600" />
                    No Edge Boxes
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    RTSP / ONVIF Native
                  </span>
                </div>
              </article>

              {/* Card 2: Instant Real-Time Alerts */}
              <article className="group flex flex-col rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg hover:shadow-sky-900/[0.06]">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-50 to-emerald-50 border border-sky-100 text-emerald-700 transition group-hover:from-sky-600 group-hover:to-emerald-600 group-hover:text-white group-hover:border-transparent">
                    <BellRing className="h-5.5 w-5.5" />
                  </div>
                  <span className="rounded-full bg-sky-50 border border-sky-200/80 px-2.5 py-1 font-mono text-[11px] font-bold text-sky-700">
                    &lt; 1s TRIGGER
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[20px] font-bold tracking-tight text-slate-900">
                  Instant Real-Time Alerts
                </h3>
                <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-slate-600">
                  Receive automated visual alerts via WhatsApp, Email, or Web
                  Dashboard the second an incident occurs.
                </p>
                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4 text-[12px] font-medium text-slate-600">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 text-emerald-800 px-2.5 py-1">
                    <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                    WhatsApp
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1">
                    <Mail className="h-3.5 w-3.5 text-sky-600" />
                    Email
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1">
                    <LayoutDashboard className="h-3.5 w-3.5 text-sky-600" />
                    Dashboard
                  </span>
                </div>
              </article>

              {/* Card 3: Custom AI Detection Models */}
              <article className="group flex flex-col rounded-2xl border border-slate-200/90 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg hover:shadow-sky-900/[0.06]">
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-50 to-emerald-50 border border-sky-100 text-sky-700 transition group-hover:from-sky-600 group-hover:to-emerald-600 group-hover:text-white group-hover:border-transparent">
                    <ScanEye className="h-5.5 w-5.5" />
                  </div>
                  <span className="rounded-full bg-slate-100 border border-slate-200 px-2.5 py-1 font-mono text-[11px] font-bold text-slate-700">
                    TOMS + VISION
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[20px] font-bold tracking-tight text-slate-900">
                  Custom AI Detection Models
                </h3>
                <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-slate-600">
                  Tailored for campuses, commercial complexes, factories, smart
                  cities, and hospitality—from anti-littering (TOMS) to
                  perimeter security and crowd monitoring.
                </p>
                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4 text-[11.5px] font-medium text-slate-600">
                  {["Campuses", "Factories", "Commercial", "Smart Cities", "Hospitality"].map(
                    (sector) => (
                      <span
                        key={sector}
                        className="rounded-lg bg-slate-100 px-2 py-1"
                      >
                        {sector}
                      </span>
                    )
                  )}
                </div>
              </article>
            </div>

            {/* Clean Vector Architecture Diagram */}
            <ArchitectureDiagram />
          </div>
        </section>

        {/* D. How It Works (3-Step Horizontal Flow) */}
        <section className="bg-white py-18 sm:py-22 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-800">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-600" />
                How It Works
              </p>
              <h2 className="mt-3.5 font-display text-[28px] sm:text-[36px] font-extrabold leading-[1.15] tracking-tight text-slate-900">
                From Passive Footage to Live AI Alerts in{" "}
                <span className="bg-gradient-to-r from-sky-600 to-emerald-600 bg-clip-text text-transparent">
                  3 Simple Steps
                </span>
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600">
                No site visits, civil work, or NVR interruptions needed to
                evaluate your existing cameras and deploy.
              </p>
            </div>

            <div className="relative mt-14">
              {/* Desktop horizontal connector track */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-7 hidden h-[2px] bg-gradient-to-r from-sky-500 via-teal-500 to-emerald-500 opacity-35 md:block"
              />

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
                {HOW_IT_WORKS_STEPS.map((step) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.number}
                      className="relative flex flex-col items-start rounded-2xl border border-slate-200/90 bg-[#f8fafc] p-7 transition hover:border-sky-300 hover:bg-white hover:shadow-md"
                    >
                      <div className="flex w-full items-center justify-between">
                        <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-600 to-emerald-600 font-mono text-[16px] font-extrabold text-white shadow-lg shadow-sky-600/20">
                          {step.number}
                        </div>
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600">
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                      </div>

                      <p className="mt-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-sky-700">
                        Step {Number(step.number)}
                      </p>
                      <h3 className="mt-1 font-display text-[20px] font-bold tracking-tight text-slate-900">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-slate-600">
                        {step.description}
                      </p>
                      <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/90 px-3 py-1 text-[12px] font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        <span>{step.deliverable}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* E. High-Converting Lead Capture Section (Primary Conversion Goal) */}
        <section
          id="lead-audit-form"
          className="scroll-mt-20 border-t border-slate-200/80 bg-gradient-to-b from-[#eef6fb] via-[#f8fafc] to-white py-18 sm:py-24 lg:py-26"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Trust & Audit Scope Card */}
              <aside className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#0b192c] p-7 sm:p-9 text-white shadow-2xl shadow-slate-900/15 lg:col-span-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(500px_280px_at_90%_0%,rgba(14,165,233,0.22),transparent_70%),radial-gradient(400px_240px_at_0%_100%,rgba(16,185,129,0.2),transparent_70%)]"
                />

                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Free Engineering Audit
                  </span>

                  <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight tracking-tight text-white">
                    What You&rsquo;ll Receive Within 4 Business Hours
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-slate-300">
                    A focused, no-obligation technical check handled directly by
                    CleanSphere&rsquo;s computer vision engineers—not a generic
                    sales deck.
                  </p>

                  <ul className="mt-6 space-y-3.5">
                    {AUDIT_BENEFITS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[13.5px] leading-snug text-slate-100"
                      >
                        <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Compact Metric Strip */}
                  <div className="mt-7 grid grid-cols-3 gap-2.5 rounded-2xl border border-slate-700/80 bg-[#081322]/90 p-3.5 text-center">
                    <div>
                      <p className="font-display text-xl font-extrabold text-sky-300 tabular-nums">
                        4 hrs
                      </p>
                      <p className="mt-0.5 text-[10.5px] font-medium text-slate-400">
                        Audit SLA
                      </p>
                    </div>
                    <div className="border-x border-slate-700/80">
                      <p className="font-display text-xl font-extrabold text-emerald-300 tabular-nums">
                        24 hrs
                      </p>
                      <p className="mt-0.5 text-[10.5px] font-medium text-slate-400">
                        Live Alerts
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-xl font-extrabold text-white tabular-nums">
                        ₹0
                      </p>
                      <p className="mt-0.5 text-[10.5px] font-medium text-slate-400">
                        New Hardware
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2 border-t border-slate-700/70 pt-5 text-[12px] text-slate-300">
                    <p className="flex items-center gap-2">
                      <Lock className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>
                        Your camera feeds stay private &amp; owned by you.
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                      <span>
                        Human-in-the-loop verification available on alerts.
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Building2 className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span>
                        CleanSphere Innovations Pvt. Ltd., Greater Noida, India
                      </span>
                    </p>
                  </div>
                </div>
              </aside>

              {/* Right High-Converting Lead Form */}
              <div className="lg:col-span-7">
                <LeadCaptureForm
                  selectedUseCase={selectedUseCase}
                  onSelectedUseCaseChange={setSelectedUseCase}
                  focusSignal={focusSignal}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* F. Minimal Footer */}
      <footer className="border-t border-slate-800 bg-[#0b192c] py-9 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
            <div className="flex flex-col items-center gap-2 sm:items-start">
              <CleanSphereLogo variant="dark" size="sm" />
              <p className="text-[13px] text-slate-300">
                Copyright © 2026 CleanSphere Innovations Pvt. Ltd.
              </p>
            </div>

            <nav
              aria-label="Footer legal and company links"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] font-medium"
            >
              <a
                href="https://cleansphereinnovation.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-sky-300 transition"
              >
                cleansphereinnovation.in
              </a>
              <span aria-hidden="true" className="text-slate-600">
                |
              </span>
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="text-slate-300 hover:text-emerald-300 transition cursor-pointer"
              >
                Privacy Policy
              </button>
            </nav>
          </div>

          <p className="mt-6 border-t border-slate-800 pt-5 text-center sm:text-left text-[11.5px] leading-relaxed text-slate-400">
            Service scope note: AI CCTV detection accuracy depends on existing
            camera resolution, placement angle, lighting, and network stability.
            Every engagement begins with a complimentary compatibility audit.
          </p>
        </div>
      </footer>

      <PrivacyPolicyModal
        open={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
      />
    </div>
  );
}
