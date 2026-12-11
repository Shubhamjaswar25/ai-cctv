"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  HardHat,
  MessageCircle,
  MoveHorizontal,
  ShieldAlert,
  Sparkles,
  Trash2,
} from "lucide-react";
import type { UseCaseOption } from "@/lib/lead-schema";

type BoxSeverity = "alert" | "safe" | "track";

interface DetectionBox {
  id: string;
  label: string;
  confidence?: string;
  left: number;
  top: number;
  width: number;
  height: number;
  severity: BoxSeverity;
  labelPosition?: "top" | "bottom";
  alignRight?: boolean;
  pulse?: boolean;
}

interface CctvScenario {
  id: string;
  shortLabel: string;
  useCaseValue: UseCaseOption;
  cameraTag: string;
  streamSpec: string;
  imageSrc: string;
  imageAlt: string;
  defaultSplit: number;
  latency: string;
  alertTitle: string;
  alertBody: string;
  alertZone: string;
  alertConfidence: string;
  boxes: DetectionBox[];
  zonePolygon?: {
    points: string;
    stroke: string;
    fill: string;
  };
  trajectoryLine?: {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
  };
  headRing?: {
    left: number;
    top: number;
    width: number;
    height: number;
  };
}

const SCENARIOS: CctvScenario[] = [
  {
    id: "toms",
    shortLabel: "Anti-Littering (TOMS)",
    useCaseValue: "Anti-Littering & Cleanliness (TOMS)",
    cameraTag: "CAM-04 • TECH PARK PLAZA",
    streamSpec: "1080P • RTSP • 25 FPS",
    imageSrc: "/images/cctv-campus-plaza.jpg",
    imageAlt:
      "Corporate campus courtyard IP camera feed showing litter discarded beside a stainless steel waste bin",
    defaultSplit: 45,
    latency: "0.7s",
    alertTitle: "TOMS Alert: Littering Detected",
    alertBody: "Cup & plastic bottle discarded outside designated waste bin.",
    alertZone: "Plaza Walkway • Gate 2",
    alertConfidence: "96.4%",
    boxes: [
      {
        id: "litter",
        label: "LITTERING",
        confidence: "96.4%",
        left: 50.2,
        top: 82.0,
        width: 12.8,
        height: 12.2,
        severity: "alert",
        labelPosition: "top",
        pulse: true,
      },
      {
        id: "bin",
        label: "BIN ZONE",
        confidence: "99.1%",
        left: 68.5,
        top: 57.4,
        width: 8.8,
        height: 25.0,
        severity: "safe",
        labelPosition: "top",
      },
      {
        id: "person-main",
        label: "PERSON #04",
        confidence: "98.2%",
        left: 26.2,
        top: 35.6,
        width: 11.8,
        height: 47.0,
        severity: "track",
        labelPosition: "top",
      },
      {
        id: "person-bg",
        label: "ID-09",
        left: 78.1,
        top: 19.4,
        width: 3.3,
        height: 13.0,
        severity: "track",
        labelPosition: "top",
        alignRight: true,
      },
    ],
    trajectoryLine: {
      x1: 35.5,
      y1: 72.5,
      x2: 51.4,
      y2: 86.2,
    },
  },
  {
    id: "perimeter",
    shortLabel: "Perimeter Security",
    useCaseValue: "Perimeter & Intrusion Security",
    cameraTag: "CAM-09 • GATE B PERIMETER",
    streamSpec: "4MP • ONVIF • NIGHT",
    imageSrc: "/images/cctv-perimeter-gate.jpg",
    imageAlt:
      "Evening industrial facility perimeter IP camera feed showing a person crossing a yellow restricted boundary near the fence",
    defaultSplit: 37,
    latency: "0.6s",
    alertTitle: "Intrusion Alert: Restricted Line",
    alertBody: "Unauthorized individual entered after-hours fence buffer zone.",
    alertZone: "North Fence • Bay B",
    alertConfidence: "98.1%",
    boxes: [
      {
        id: "intruder",
        label: "INTRUSION",
        confidence: "98.1%",
        left: 58.3,
        top: 41.8,
        width: 6.8,
        height: 23.6,
        severity: "alert",
        labelPosition: "top",
        pulse: true,
      },
      {
        id: "van",
        label: "VEHICLE • AUTH",
        confidence: "99.0%",
        left: 2.5,
        top: 33.0,
        width: 25.4,
        height: 19.8,
        severity: "safe",
        labelPosition: "top",
      },
    ],
    zonePolygon: {
      points: "40.5,32.5 56.5,48.5 97.5,99.5 79.0,99.5 52.0,57.5 39.8,33.2",
      stroke: "rgba(244, 63, 94, 0.85)",
      fill: "rgba(244, 63, 94, 0.16)",
    },
  },
  {
    id: "safety",
    shortLabel: "Workplace Safety",
    useCaseValue: "Workplace Safety & Compliance",
    cameraTag: "CAM-12 • WAREHOUSE AISLE 3",
    streamSpec: "1080P • RTSP • 30 FPS",
    imageSrc: "/images/cctv-factory-floor.jpg",
    imageAlt:
      "Industrial warehouse floor IP camera feed highlighting one compliant worker wearing a hard hat and one worker without a hard hat",
    defaultSplit: 39,
    latency: "0.8s",
    alertTitle: "Safety Alert: Missing Hard Hat",
    alertBody: "Worker inside active pallet racking zone without helmet PPE.",
    alertZone: "Warehouse Aisle 3",
    alertConfidence: "94.7%",
    boxes: [
      {
        id: "no-ppe",
        label: "NO HARD HAT",
        confidence: "94.7%",
        left: 57.0,
        top: 39.2,
        width: 6.0,
        height: 28.0,
        severity: "alert",
        labelPosition: "top",
        pulse: true,
      },
      {
        id: "ppe-ok",
        label: "PPE COMPLIANT",
        confidence: "99.3%",
        left: 16.6,
        top: 46.2,
        width: 9.2,
        height: 38.2,
        severity: "safe",
        labelPosition: "top",
      },
      {
        id: "forklift",
        label: "FORKLIFT • IDLE",
        left: 21.8,
        top: 26.5,
        width: 7.3,
        height: 12.2,
        severity: "track",
        labelPosition: "top",
      },
    ],
    headRing: {
      left: 58.9,
      top: 39.6,
      width: 2.8,
      height: 4.8,
    },
  },
];

const SEVERITY_STYLES: Record<
  BoxSeverity,
  {
    border: string;
    corner: string;
    fill: string;
    tag: string;
  }
> = {
  alert: {
    border: "border-rose-400/75",
    corner: "border-rose-400",
    fill: "bg-rose-500/14",
    tag: "bg-rose-600 text-white shadow-md shadow-rose-950/60",
  },
  safe: {
    border: "border-emerald-400/70",
    corner: "border-emerald-400",
    fill: "bg-emerald-500/10",
    tag: "bg-emerald-600 text-white shadow-md shadow-emerald-950/60",
  },
  track: {
    border: "border-sky-400/70",
    corner: "border-sky-300",
    fill: "bg-sky-500/10",
    tag: "bg-sky-600/95 text-white shadow-md shadow-sky-950/60",
  },
};

interface CctvComparisonHeroProps {
  onSelectScenarioUseCase: (useCase: UseCaseOption) => void;
}

export function CctvComparisonHero({
  onSelectScenarioUseCase,
}: CctvComparisonHeroProps) {
  const [activeId, setActiveId] = useState<string>(SCENARIOS[0].id);
  const [split, setSplit] = useState<number>(SCENARIOS[0].defaultSplit);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);
  const [clockText, setClockText] = useState<string>("LIVE • 14:28:09 IST");

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const scenario = SCENARIOS.find((item) => item.id === activeId) ?? SCENARIOS[0];

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setClockText(`${formatted} IST`);
      } catch {
        setClockText("LIVE STREAM");
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const updateSplitFromClientX = useCallback((clientX: number) => {
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(92, Math.max(8, pct));
    setSplit(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    setHasInteracted(true);
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateSplitFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setHasInteracted(true);
      setSplit((prev) => Math.max(8, prev - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setHasInteracted(true);
      setSplit((prev) => Math.min(92, prev + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setHasInteracted(true);
      setSplit(8);
    } else if (e.key === "End") {
      e.preventDefault();
      setHasInteracted(true);
      setSplit(92);
    }
  };

  const handleScenarioSwitch = (next: CctvScenario) => {
    setActiveId(next.id);
    setSplit(next.defaultSplit);
  };

  const getScenarioIcon = (id: string) => {
    if (id === "toms") return <Trash2 className="h-3.5 w-3.5 shrink-0" />;
    if (id === "perimeter") return <ShieldAlert className="h-3.5 w-3.5 shrink-0" />;
    return <HardHat className="h-3.5 w-3.5 shrink-0" />;
  };

  return (
    <div className="relative">
      {/* CleanSphere signature ambient glow behind hardware console */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[28px] bg-gradient-to-br from-sky-400/25 via-transparent to-emerald-400/25 blur-xl"
      />

      {/* Interactive Scenario Selector Tabs */}
      <div
        role="tablist"
        aria-label="Select AI CCTV demo scenario"
        className="relative mb-2.5 flex flex-wrap items-center justify-between gap-2"
      >
        <div className="inline-flex w-full sm:w-auto items-center gap-1 rounded-full border border-slate-200 bg-white/95 p-1 shadow-sm overflow-x-auto">
          {SCENARIOS.map((item) => {
            const active = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleScenarioSwitch(item)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold whitespace-nowrap transition cursor-pointer ${
                  active
                    ? "bg-[#0b192c] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {getScenarioIcon(item.id)}
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <span className="hidden xl:inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
          <MoveHorizontal className="h-3.5 w-3.5 text-sky-600" />
          Drag slider to compare feeds
        </span>
      </div>

      {/* Deep Navy Surveillance Console Frame */}
      <div className="relative overflow-hidden rounded-[22px] border border-slate-700/80 bg-[#0b192c] shadow-2xl shadow-slate-900/25">
        {/* Top Telemetry Status Header */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-700/70 bg-[#081322] px-3.5 py-2.5 text-[11px]">
          <div className="flex min-w-0 items-center gap-2">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="truncate font-mono font-semibold tracking-wide text-slate-100">
              {scenario.cameraTag}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden sm:inline-flex rounded-full border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] font-medium text-sky-300">
              {scenario.streamSpec}
            </span>
            <span className="font-mono text-[10px] tabular-nums text-slate-400">
              {clockText}
            </span>
          </div>
        </div>

        {/* 16:9 Interactive Before/After Comparison Viewport */}
        <div
          ref={viewportRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          role="slider"
          tabIndex={0}
          aria-label="Compare standard raw CCTV feed on the left with CleanSphere AI detection feed on the right"
          aria-valuemin={8}
          aria-valuemax={92}
          aria-valuenow={Math.round(split)}
          className="relative aspect-video w-full select-none touch-none overflow-hidden bg-slate-950 cursor-ew-resize focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-400"
        >
          {/* BASE LAYER — Standard Raw CCTV Feed (Visible on Left) */}
          <Image
            src={scenario.imageSrc}
            alt={scenario.imageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 56vw, 100vw"
            draggable={false}
            className="object-cover brightness-[0.88] contrast-[0.94] saturate-[0.58]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(15,23,42,0.08)_0px,rgba(15,23,42,0.08)_1px,transparent_1px,transparent_3px)]"
          />

          {/* Raw CCTV Badge */}
          <div className="pointer-events-none absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-slate-300 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
            RAW CCTV • PASSIVE
          </div>

          {/* ENHANCED AI LAYER — CleanSphere Vision Overlays (Clipped Right of Divider) */}
          <div
            aria-hidden="true"
            style={{ clipPath: `inset(0 0 0 ${split}%)` }}
            className="pointer-events-none absolute inset-0"
          >
            <Image
              src={scenario.imageSrc}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 56vw, 100vw"
              draggable={false}
              className="object-cover brightness-[1.02] contrast-[1.07] saturate-[1.08]"
            />

            {/* Subtle teal/sky analytical lens tint */}
            <div className="absolute inset-0 bg-gradient-to-tr from-sky-950/12 via-transparent to-emerald-900/12" />

            {/* Optional SVG Zone Polygons & Trajectory Vector */}
            {(scenario.zonePolygon || scenario.trajectoryLine) && (
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
              >
                {scenario.zonePolygon && (
                  <polygon
                    points={scenario.zonePolygon.points}
                    fill={scenario.zonePolygon.fill}
                    stroke={scenario.zonePolygon.stroke}
                    strokeWidth="0.45"
                    strokeDasharray="1.8 1.2"
                  />
                )}
                {scenario.trajectoryLine && (
                  <line
                    x1={scenario.trajectoryLine.x1}
                    y1={scenario.trajectoryLine.y1}
                    x2={scenario.trajectoryLine.x2}
                    y2={scenario.trajectoryLine.y2}
                    stroke="rgba(56, 189, 248, 0.9)"
                    strokeWidth="0.45"
                    strokeDasharray="1.6 1.2"
                  />
                )}
              </svg>
            )}

            {/* Optional Head PPE Focus Ring */}
            {scenario.headRing && (
              <div
                style={{
                  left: `${scenario.headRing.left}%`,
                  top: `${scenario.headRing.top}%`,
                  width: `${scenario.headRing.width}%`,
                  height: `${scenario.headRing.height}%`,
                }}
                className="absolute rounded-full border-2 border-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.85)]"
              />
            )}

            {/* Precision Corner-Bracketed AI Detection Bounding Boxes */}
            {scenario.boxes.map((box) => {
              const palette = SEVERITY_STYLES[box.severity];
              return (
                <div
                  key={box.id}
                  style={{
                    left: `${box.left}%`,
                    top: `${box.top}%`,
                    width: `${box.width}%`,
                    height: `${box.height}%`,
                  }}
                  className={`absolute border ${palette.border} ${palette.fill}`}
                >
                  {/* Sharp reticle corner ticks */}
                  <span className={`absolute -left-[1.5px] -top-[1.5px] h-2 w-2 border-l-2 border-t-2 ${palette.corner}`} />
                  <span className={`absolute -right-[1.5px] -top-[1.5px] h-2 w-2 border-r-2 border-t-2 ${palette.corner}`} />
                  <span className={`absolute -bottom-[1.5px] -left-[1.5px] h-2 w-2 border-b-2 border-l-2 ${palette.corner}`} />
                  <span className={`absolute -bottom-[1.5px] -right-[1.5px] h-2 w-2 border-b-2 border-r-2 ${palette.corner}`} />

                  {/* Pulse ring for active alert detections */}
                  {box.pulse && (
                    <span className="absolute -inset-1 rounded-[2px] border border-rose-400/60 animate-pulse" />
                  )}

                  {/* Confidence label tag */}
                  <span
                    className={`absolute ${
                      box.labelPosition === "bottom"
                        ? "top-full mt-1"
                        : "bottom-full mb-1"
                    } ${
                      box.alignRight ? "right-0" : "left-0"
                    } inline-flex items-center gap-1 whitespace-nowrap rounded px-1.5 py-0.5 font-mono text-[9px] sm:text-[10px] font-bold tracking-wide ${
                      palette.tag
                    }`}
                  >
                    {box.severity === "alert" && (
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    )}
                    <span>{box.label}</span>
                    {box.confidence && (
                      <span className="opacity-90 tabular-nums">{box.confidence}</span>
                    )}
                  </span>
                </div>
              );
            })}

            {/* CleanSphere Active AI Badge */}
            <div className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md border border-emerald-400/45 bg-[#06231c]/85 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-emerald-300 backdrop-blur-sm">
              <Sparkles className="h-3 w-3 text-emerald-400" />
              CLEANSPHERE AI • ACTIVE
            </div>
          </div>

          {/* Vertical Glowing Split Divider & Centered Handle */}
          <div
            aria-hidden="true"
            style={{ left: `${split}%` }}
            className="pointer-events-none absolute inset-y-0 z-20 -translate-x-1/2"
          >
            <div className="h-full w-[2px] bg-gradient-to-b from-sky-400 via-emerald-300 to-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.9)]" />
            <div
              className={`absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#0b192c] text-white shadow-xl transition-transform ${
                isDragging ? "scale-110 ring-4 ring-emerald-400/35" : ""
              }`}
            >
              <MoveHorizontal className="h-4 w-4 text-emerald-300" />
            </div>

            {!hasInteracted && (
              <div className="absolute left-1/2 top-[calc(50%+30px)] -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-950/85 px-2.5 py-0.5 text-[10px] font-semibold text-white shadow-md backdrop-blur-sm border border-white/15">
                Drag
              </div>
            )}
          </div>
        </div>

        {/* Integrated Instant WhatsApp Alert Card & Quick Controls (Below video so footage stays unobstructed) */}
        <div className="border-t border-slate-700/70 bg-gradient-to-r from-[#0b192c] via-[#0e2239] to-[#0a232b] p-3.5 sm:p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Compact WhatsApp Notification Mockup */}
            <div className="flex min-w-0 items-start gap-3 rounded-xl border border-emerald-400/30 bg-[#0d282c]/70 px-3.5 py-2.5">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white shadow-md shadow-emerald-900/50">
                <MessageCircle className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    <BellRing className="h-3 w-3" />
                    WhatsApp Alert Sent
                  </span>
                  <span className="font-mono text-[10px] tabular-nums text-slate-400">
                    {scenario.latency} latency • {scenario.alertConfidence} conf.
                  </span>
                </div>
                <p className="mt-0.5 text-[13px] font-bold leading-snug text-white">
                  {scenario.alertTitle}
                </p>
                <p className="mt-0.5 text-[11.5px] leading-snug text-slate-300">
                  {scenario.alertBody}
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[10.5px] text-emerald-200/90">
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                    Snapshot + 10s clip attached
                  </span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-300">{scenario.alertZone}</span>
                </div>
              </div>
            </div>

            {/* Quick View Preset + Pre-fill CTA */}
            <div className="flex shrink-0 sm:flex-col items-center sm:items-end justify-between gap-2">
              <div className="inline-flex items-center rounded-lg border border-slate-700/80 bg-[#081322] p-0.5 text-[10.5px] font-medium">
                {[
                  { label: "Raw", value: 88 },
                  { label: "Split", value: scenario.defaultSplit },
                  { label: "AI View", value: 10 },
                ].map((preset) => {
                  const isActive = Math.abs(split - preset.value) < 6;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setHasInteracted(true);
                        setSplit(preset.value);
                      }}
                      className={`rounded-md px-2 py-1 transition cursor-pointer ${
                        isActive
                          ? "bg-sky-600 text-white font-semibold"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onSelectScenarioUseCase(scenario.useCaseValue)}
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-sky-300 hover:text-emerald-300 transition whitespace-nowrap cursor-pointer"
              >
                <span>Test for my cameras</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
