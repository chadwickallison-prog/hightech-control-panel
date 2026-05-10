// Design Philosophy: Swiss aerospace mission-control interface with graphite command surfaces, cyan telemetry accents, labeled controls, and executive-grade operational clarity.
import { useMemo, useState } from "react";
import { Link } from "wouter";
import { Activity, ArrowUpRight, BrainCircuit, DatabaseZap, Gauge, Layers3, Radar, ShieldCheck, SlidersHorizontal, TrendingUp, Zap } from "lucide-react";
import { controls } from "@/lib/controlData";

const commandBridgeBg = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_command_bridge_bg-RrxnxN6ZQnDFzKKmAVEmsw.webp";
const holoCore = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_holo_core-NqzLWmUm8FVz9zbNDXSyum.webp";
const metalTexture = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_metal_texture-QHpmSP6GtFjG4ZpkUoKZe2.webp";

const iconMap = {
  DatabaseZap,
  ShieldCheck,
  Layers3,
  BrainCircuit,
  Radar,
  TrendingUp,
};

const telemetry = [
  ["Uptime", "99.98%"],
  ["Risk Index", "Low"],
  ["Signal Confidence", "94%"],
  ["Decision Latency", "18 ms"],
];

const railModes = [
  {
    id: "pulse",
    label: "System Pulse",
    shortLabel: "Pulse",
    icon: Activity,
    state: "Live",
    summary: "Monitors platform heartbeat, service uptime, signal confidence, and operational alerts across all six controls.",
    focus: "Real-time reliability posture",
    metrics: [
      ["Heartbeat", "Stable"],
      ["Alerts", "2 open"],
      ["SLA", "99.98%"],
      ["Next scan", "00:42"],
    ],
  },
  {
    id: "performance",
    label: "Performance",
    shortLabel: "Perf",
    icon: Gauge,
    state: "Optimized",
    summary: "Surfaces throughput, latency, queue load, model cycle time, and the controls most likely to affect executive outcomes.",
    focus: "Capacity and latency command view",
    metrics: [
      ["Throughput", "2.4M/hr"],
      ["Latency", "18 ms"],
      ["Backlog", "18.2K"],
      ["Load", "76%"],
    ],
  },
  {
    id: "actions",
    label: "Fast Actions",
    shortLabel: "Actions",
    icon: Zap,
    state: "Primed",
    summary: "Prioritizes approval gates, rollback readiness, retraining triggers, and ROI follow-ups that need operator attention.",
    focus: "Action queue and intervention layer",
    metrics: [
      ["Approvals", "4"],
      ["Rollbacks", "Ready"],
      ["Triggers", "7"],
      ["Owners", "Synced"],
    ],
  },
];

export default function Home() {
  const [activeModeId, setActiveModeId] = useState(railModes[0].id);
  const activeMode = useMemo(() => railModes.find((mode) => mode.id === activeModeId) ?? railModes[0], [activeModeId]);

  return (
    <main className="min-h-screen overflow-hidden bg-[#070a0d] text-slate-100 selection:bg-cyan-300/30 selection:text-cyan-50">
      <div className="fixed inset-0 bg-cover bg-center opacity-45" style={{ backgroundImage: `url(${commandBridgeBg})` }} aria-hidden="true" />
      <div className="fixed inset-0 opacity-[0.18] mix-blend-screen" style={{ backgroundImage: `url(${metalTexture})`, backgroundSize: "cover", backgroundPosition: "center" }} aria-hidden="true" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_78%_16%,rgba(32,211,238,0.24),transparent_30%),linear-gradient(110deg,rgba(7,10,13,0.98)_0%,rgba(7,10,13,0.76)_48%,rgba(7,10,13,0.94)_100%)]" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-[1500px] flex-col px-5 py-5 sm:px-7 lg:px-9">
        <header className="mb-5 grid gap-4 border border-white/10 bg-black/35 px-5 py-4 backdrop-blur-2xl lg:grid-cols-[280px_1fr_310px]">
          <section className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center border border-cyan-300/40 bg-cyan-300/10 shadow-[0_0_34px_rgba(34,211,238,0.18)]">
              <SlidersHorizontal className="h-6 w-6 text-cyan-200" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-cyan-200/80">Nexus Control</p>
              <h1 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">Command Panel</h1>
            </div>
          </section>
          <section className="hidden items-center justify-center lg:flex">
            <div className="flex items-center gap-4 text-xs uppercase tracking-[0.26em] text-slate-300">
              <span className="h-px w-20 bg-gradient-to-r from-transparent to-cyan-300/70" />
              Enterprise Intelligence Operations
              <span className="h-px w-20 bg-gradient-to-l from-transparent to-cyan-300/70" />
            </div>
          </section>
          <section className="grid grid-cols-2 gap-3 text-right sm:grid-cols-4 lg:grid-cols-2">
            {telemetry.map(([k, v]) => (
              <div key={k} className="border border-white/10 bg-white/[0.04] px-3 py-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">{k}</p>
                <p className="font-mono text-sm font-semibold text-cyan-100">{v}</p>
              </div>
            ))}
          </section>
        </header>

        <div className="grid flex-1 gap-5 lg:grid-cols-[168px_1fr_360px]">
          <aside className="hidden border border-white/10 bg-white/[0.035] p-4 backdrop-blur-xl lg:block" aria-label="Mission focus controls">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.28em] text-slate-500">Focus Controls</p>
            <div className="grid gap-3">
              {railModes.map((mode) => {
                const Icon = mode.icon;
                const isActive = activeMode.id === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setActiveModeId(mode.id)}
                    aria-pressed={isActive}
                    className={`group grid gap-2 border px-3 py-3 text-left transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 ${isActive ? "border-cyan-200 bg-cyan-300/15 text-cyan-50 shadow-[0_0_28px_rgba(34,211,238,0.24)]" : "border-white/10 bg-black/30 text-slate-300 hover:border-cyan-300/55 hover:bg-cyan-300/10 hover:text-cyan-100"}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`grid h-10 w-10 shrink-0 place-items-center border ${isActive ? "border-cyan-200/70 bg-black/35" : "border-white/10 bg-black/25 group-hover:border-cyan-300/40"}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block font-display text-base font-semibold tracking-[-0.02em]">{mode.shortLabel}</span>
                        <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">{mode.state}</span>
                      </span>
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">{mode.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-5 border border-cyan-300/20 bg-cyan-300/8 p-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-cyan-200">Selected Mode</p>
              <p className="mt-2 font-display text-lg font-semibold tracking-[-0.03em] text-white">{activeMode.label}</p>
              <p className="mt-2 text-xs leading-5 text-slate-400">{activeMode.focus}</p>
            </div>
            <div className="mt-6 font-mono text-[10px] uppercase tracking-[0.32em] text-slate-500 [writing-mode:vertical-rl]">Secure Ops Layer</div>
          </aside>

          <section className="grid gap-5 xl:grid-rows-[auto_1fr]">
            <div className="grid gap-5 border border-white/10 bg-black/45 p-5 backdrop-blur-2xl xl:grid-cols-[1.1fr_0.9fr]">
              <div className="max-w-3xl">
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.34em] text-cyan-200">Six executive controls</p>
                <h2 className="font-display text-4xl font-semibold leading-[0.95] tracking-[-0.06em] text-white sm:text-6xl">
                  High-tech operating panel for intelligent enterprise control.
                </h2>
              </div>
              <div className="grid content-end gap-4">
                <div className="border border-cyan-300/20 bg-cyan-300/8 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-200">Active left-rail mode</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">{activeMode.label}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{activeMode.summary}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Live telemetry', 'Governed controls', 'Executive ROI'].map((item) => (
                    <span key={item} className="border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-100">{item}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {controls.map((item) => {
                const Icon = iconMap[item.icon];
                return (
                  <Link key={item.id} href={`/controls/${item.slug}`} className="group relative overflow-hidden border border-white/10 bg-slate-950/72 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.38)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-slate-900/86 focus-visible:border-cyan-300/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/35">
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent opacity-70" />
                    <div className="mb-5 flex items-start justify-between gap-4">
                      <div className="grid h-12 w-12 place-items-center border border-cyan-300/30 bg-cyan-300/10 text-cyan-100 transition duration-300 group-hover:bg-cyan-300/18">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="text-right">
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">Control {item.id}</p>
                        <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-200">{item.status}</p>
                      </div>
                    </div>
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">{item.label}</h3>
                    <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">{item.description}</p>
                    <div className="mt-5 flex items-end justify-between border-t border-white/10 pt-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">Current Signal</p>
                        <p className="font-mono text-2xl font-semibold text-cyan-100">{item.value}</p>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">{item.unit}</p>
                      </div>
                      <div className="w-24">
                        <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-slate-500"><span>Load</span><span>{item.signal}%</span></div>
                        <div className="h-2 bg-white/10">
                          <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-300 shadow-[0_0_18px_rgba(34,211,238,0.45)]" style={{ width: `${item.signal}%` }} />
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between border border-cyan-300/20 bg-cyan-300/8 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-100">
                      Open Detail Page <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          <aside className="grid gap-5 lg:grid-rows-[auto_1fr]">
            <section className="border border-cyan-300/20 bg-black/48 p-5 backdrop-blur-2xl">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-cyan-200/80">AI Core</p>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">Operational Brain</h3>
                </div>
                <ArrowUpRight className="h-5 w-5 text-cyan-200" />
              </div>
              <div className="relative mx-auto my-4 grid h-56 w-56 place-items-center">
                <div className="absolute inset-4 rounded-full border border-cyan-300/20 animate-[spin_18s_linear_infinite]" />
                <img src={holoCore} alt="Abstract holographic intelligence core" className="h-52 w-52 object-contain drop-shadow-[0_0_34px_rgba(34,211,238,0.32)]" />
              </div>
              <p className="text-sm leading-6 text-slate-300">Unified command logic routes signals between data, models, governance, and ROI outcomes.</p>
            </section>

            <section className="border border-white/10 bg-slate-950/70 p-5 backdrop-blur-2xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-slate-500">Mission State</p>
              <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.05em] text-white">{activeMode.focus}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{activeMode.summary}</p>
              <div className="mt-6 grid gap-3">
                {activeMode.metrics.map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between border border-white/10 bg-white/[0.035] px-4 py-3">
                    <span className="text-sm text-slate-400">{label}</span>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-100">{value}</span>
                  </div>
                ))}
              </div>
              <Link href={activeMode.id === "actions" ? "/controls/mlops-monitor" : activeMode.id === "performance" ? "/controls/data-intake" : "/controls/roi-dashboard"} className="mt-6 block w-full border border-cyan-300/35 bg-cyan-300/12 px-5 py-4 text-center font-mono text-xs uppercase tracking-[0.24em] text-cyan-50 transition duration-300 hover:bg-cyan-300/20 hover:shadow-[0_0_32px_rgba(34,211,238,0.18)]">
                Open {activeMode.shortLabel} Detail
              </Link>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
