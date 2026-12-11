import {
  Bell,
  Cctv,
  Cpu,
  LayoutDashboard,
  Lock,
  Mail,
  MessageCircle,
  Server,
} from "lucide-react";

export function ArchitectureDiagram() {
  return (
    <div className="mt-10 overflow-hidden rounded-3xl border border-slate-800 bg-[#0b192c] p-6 sm:p-8 lg:p-10 text-white shadow-xl shadow-slate-900/15 relative">
      {/* Subtle blueprint radial tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_260px_at_50%_0%,rgba(14,165,233,0.16),transparent_70%),radial-gradient(450px_220px_at_100%_100%,rgba(16,185,129,0.14),transparent_70%)]"
      />

      <div className="relative">
        <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300">
              Software-Only Deployment Architecture
            </p>
            <h3 className="mt-1 font-display text-lg sm:text-xl font-bold tracking-tight text-white">
              How CleanSphere Plugs Directly Into Your Existing Camera Network
            </h3>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11.5px] font-semibold text-emerald-300">
            <Lock className="h-3.5 w-3.5" />
            TLS Encrypted • Read-Only Stream
          </span>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[1fr_auto_1.15fr_auto_1fr] lg:gap-3">
          {/* Node 1: Existing CCTV */}
          <div className="flex flex-col rounded-2xl border border-slate-700/80 bg-[#0f223a]/90 p-5">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/15 text-sky-300">
                <Cctv className="h-5 w-5" />
              </div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                Your Site
              </span>
            </div>
            <h4 className="mt-3.5 font-display text-[15px] font-bold text-white">
              Existing CCTV &amp; NVR/DVR
            </h4>
            <p className="mt-1 text-[12.5px] leading-relaxed text-slate-300">
              Uses your installed IP cameras with zero rewiring or hardware swap.
            </p>
            <div className="mt-auto pt-3.5 flex flex-wrap gap-1.5 font-mono text-[10px] text-slate-300">
              <span className="rounded-md border border-slate-700 bg-slate-900/80 px-2 py-0.5">
                Hikvision
              </span>
              <span className="rounded-md border border-slate-700 bg-slate-900/80 px-2 py-0.5">
                Dahua
              </span>
              <span className="rounded-md border border-slate-700 bg-slate-900/80 px-2 py-0.5">
                CP Plus
              </span>
              <span className="rounded-md border border-slate-700 bg-slate-900/80 px-2 py-0.5">
                ONVIF
              </span>
            </div>
          </div>

          {/* Connector 1 */}
          <div className="flex flex-col items-center justify-center py-1 lg:px-1">
            <span className="mb-1.5 rounded-full border border-sky-400/25 bg-sky-950/90 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider text-sky-300 whitespace-nowrap">
              RTSP / ONVIF
            </span>
            <svg
              width="72"
              height="16"
              viewBox="0 0 72 16"
              fill="none"
              aria-hidden="true"
              className="hidden lg:block"
            >
              <line
                x1="2"
                y1="8"
                x2="62"
                y2="8"
                stroke="#38bdf8"
                strokeWidth="2"
                strokeDasharray="5 4"
                className="animate-stream-dash"
              />
              <path
                d="M59 3L67 8L59 13"
                stroke="#38bdf8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <svg
              width="16"
              height="28"
              viewBox="0 0 16 28"
              fill="none"
              aria-hidden="true"
              className="lg:hidden"
            >
              <line
                x1="8"
                y1="2"
                x2="8"
                y2="21"
                stroke="#38bdf8"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              <path
                d="M3 18L8 25L13 18"
                stroke="#38bdf8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Node 2: CleanSphere AI Engine */}
          <div className="relative flex flex-col rounded-2xl border border-emerald-400/45 bg-gradient-to-br from-[#0e2b45] via-[#0d2a3d] to-[#0a2f2e] p-5 shadow-lg shadow-emerald-950/40">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 text-white shadow-md shadow-sky-900/50">
                <Cpu className="h-5 w-5" />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                CLOUD / EDGE
              </span>
            </div>
            <h4 className="mt-3.5 font-display text-[15px] font-bold text-white">
              CleanSphere AI Vision Engine
            </h4>
            <p className="mt-1 text-[12.5px] leading-relaxed text-slate-200/90">
              Real-time computer vision models filter noise &amp; detect verified
              incidents 24×7.
            </p>
            <div className="mt-auto pt-3.5 grid grid-cols-2 gap-1.5 text-[10.5px] font-medium text-emerald-100">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-white/8 px-2 py-1">
                <Server className="h-3 w-3 text-sky-300 shrink-0" />
                Zero Edge Boxes
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-white/8 px-2 py-1">
                <Lock className="h-3 w-3 text-emerald-300 shrink-0" />
                TOMS / PPE / Zone
              </span>
            </div>
          </div>

          {/* Connector 2 */}
          <div className="flex flex-col items-center justify-center py-1 lg:px-1">
            <span className="mb-1.5 rounded-full border border-emerald-400/25 bg-emerald-950/90 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider text-emerald-300 whitespace-nowrap">
              &lt; 1s ALERT
            </span>
            <svg
              width="72"
              height="16"
              viewBox="0 0 72 16"
              fill="none"
              aria-hidden="true"
              className="hidden lg:block"
            >
              <line
                x1="2"
                y1="8"
                x2="62"
                y2="8"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="5 4"
                className="animate-stream-dash"
              />
              <path
                d="M59 3L67 8L59 13"
                stroke="#10b981"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <svg
              width="16"
              height="28"
              viewBox="0 0 16 28"
              fill="none"
              aria-hidden="true"
              className="lg:hidden"
            >
              <line
                x1="8"
                y1="2"
                x2="8"
                y2="21"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="4 3"
              />
              <path
                d="M3 18L8 25L13 18"
                stroke="#10b981"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Node 3: Instant Alerts */}
          <div className="flex flex-col rounded-2xl border border-slate-700/80 bg-[#0f223a]/90 p-5">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                <Bell className="h-5 w-5" />
              </div>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                Your Team
              </span>
            </div>
            <h4 className="mt-3.5 font-display text-[15px] font-bold text-white">
              WhatsApp &amp; Dashboard Alerts
            </h4>
            <p className="mt-1 text-[12.5px] leading-relaxed text-slate-300">
              Actionable snapshots, location tags, and daily compliance logs sent
              instantly.
            </p>
            <div className="mt-auto pt-3.5 flex flex-wrap gap-1.5 text-[10.5px] font-medium text-slate-200">
              <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                <MessageCircle className="h-3 w-3" />
                WhatsApp
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900/80 px-2 py-0.5">
                <Mail className="h-3 w-3 text-sky-300" />
                Email
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-900/80 px-2 py-0.5">
                <LayoutDashboard className="h-3 w-3 text-sky-300" />
                Dashboard
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
