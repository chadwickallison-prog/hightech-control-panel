// Design Philosophy: Swiss aerospace mission-control interface with graphite command surfaces, cyan telemetry accents, labeled controls, and executive-grade operational clarity.
import { useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  Activity,
  ArrowUpRight,
  BrainCircuit,
  Cpu,
  DatabaseZap,
  Gauge,
  GitBranch,
  Layers3,
  Network,
  Radar,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { ReportingToolsPanel } from "@/components/ReportingToolsPanel";
import { controls } from "@/lib/controlData";
import { teamDashboards } from "@/lib/teamData";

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

const heroActions = [
  {
    label: "Executive ROI",
    modeId: "performance",
    helper: "Show performance impact",
  },
  {
    label: "Live telemetry",
    modeId: "pulse",
    helper: "Show system pulse",
  },
  {
    label: "Governed controls",
    modeId: "actions",
    helper: "Show action governance",
  },
];

const brainLayers = [
  {
    id: "fusion",
    label: "Signal Fusion",
    icon: Network,
    headline: "Cross-domain signal fusion",
    copy: "Combines intake, quality, features, model state, drift, and value signals into one active intelligence graph.",
    metrics: [
      ["Nodes", "1.8K"],
      ["Edges", "9.4K"],
      ["Sync", "Live"],
    ],
  },
  {
    id: "reasoning",
    label: "Decision Matrix",
    icon: BrainCircuit,
    headline: "Explainable decision routing",
    copy: "Ranks anomalies, approvals, retraining candidates, and ROI interventions by operational impact and confidence.",
    metrics: [
      ["Confidence", "94%"],
      ["Latency", "18 ms"],
      ["Policies", "32"],
    ],
  },
  {
    id: "automation",
    label: "Autonomy Queue",
    icon: GitBranch,
    headline: "Human-governed automation queue",
    copy: "Separates safe auto-remediation from approvals requiring human command review, rollback readiness, or executive decisioning.",
    metrics: [
      ["Auto", "17"],
      ["Review", "4"],
      ["Ready", "99%"],
    ],
  },
];

export default function Home() {
  const [activeModeId, setActiveModeId] = useState(railModes[0].id);
  const [activeBrainLayerId, setActiveBrainLayerId] = useState(brainLayers[0].id);
  const [selectedTeamSlug, setSelectedTeamSlug] = useState(teamDashboards[0].slug);
  const [, navigate] = useLocation();
  const [brainExpanded, setBrainExpanded] = useState(false);
  const activeMode = useMemo(() => railModes.find((mode) => mode.id === activeModeId) ?? railModes[0], [activeModeId]);
  const activeBrainLayer = useMemo(() => brainLayers.find((layer) => layer.id === activeBrainLayerId) ?? brainLayers[0], [activeBrainLayerId]);
  const ActiveBrainIcon = activeBrainLayer.icon;

  return (
    <main className="min-h-screen overflow-hidden bg-[#070a0d] text-slate-100 selection:bg-cyan-300/30 selection:text-cyan-50">
      <div className="fixed inset-0 bg-cover bg-center opacity-45" style={{ backgroundImage: `url(${commandBridgeBg})` }} aria-hidden="true" />
      <div className="fixed inset-0 opacity-[0.18] mix-blend-screen" style={{ backgroundImage: `url(${metalTexture})`, backgroundSize: "cover", backgroundPosition: "center" }} aria-hidden="true" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_78%_16%,rgba(32,211,238,0.24),transparent_30%),linear-gradient(110deg,rgba(7,10,13,0.98)_0%,rgba(7,10,13,0.76)_48%,rgba(7,10,13,0.94)_100%)]" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-[1500px] flex-col px-5 py-5 sm:px-7 lg:px-9">
        <header className="mb-5 grid gap-4 border border-white/10 bg-black/35 px-5 py-4 backdrop-blur-2xl lg:grid-cols-[430px_1fr_310px]">
          <section className="grid gap-3">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center border border-cyan-300/40 bg-cyan-300/10 shadow-[0_0_34px_rgba(34,211,238,0.18)]">
                <SlidersHorizontal className="h-6 w-6 text-cyan-200" />
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-cyan-200/80">Nexus Control</p>
                <h1 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">Command Panel</h1>
              </div>
            </div>
            <div className="grid gap-3 xl:grid-cols-[1fr_1.25fr]">
              <label className="grid gap-1.5 self-start" htmlFor="team-view-select">
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-slate-500">Operational Team View</span>
                <select
                  id="team-view-select"
                  value={selectedTeamSlug}
                  onChange={(event) => {
                    setSelectedTeamSlug(event.target.value);
                    navigate(`/teams/${event.target.value}`);
                  }}
                  className="w-full border border-cyan-300/24 bg-slate-950/80 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-100 outline-none transition duration-300 hover:border-cyan-200/60 focus:border-cyan-100 focus:ring-2 focus:ring-cyan-300/30"
                  aria-label="Select operational team view"
                >
                  {teamDashboards.map((team) => (
                    <option key={team.slug} value={team.slug} className="bg-slate-950 text-cyan-50">
                      {team.label}
                    </option>
                  ))}
                </select>
              </label>
              <ReportingToolsPanel teamSlug={selectedTeamSlug} pageLabel="the selected team view" compact />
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

        <div className="grid flex-1 gap-5 lg:grid-cols-[168px_1fr_392px]">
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
            <div className="grid min-h-[310px] gap-5 border border-white/10 bg-black/45 p-5 backdrop-blur-2xl xl:grid-cols-[0.82fr_1.18fr]">
              <div className="relative flex min-h-[220px] flex-col justify-end overflow-hidden border border-cyan-300/12 bg-[radial-gradient(circle_at_18%_18%,rgba(34,211,238,0.14),transparent_34%),linear-gradient(135deg,rgba(8,47,73,0.34),rgba(2,6,23,0.12))] p-5 shadow-[inset_0_0_60px_rgba(8,145,178,0.08)]">
                <div className="absolute left-5 top-5 h-10 w-10 border-l border-t border-cyan-200/35" />
                <div className="absolute bottom-5 right-5 h-10 w-10 border-b border-r border-cyan-200/35" />
                <p className="font-display text-3xl font-semibold uppercase tracking-[0.12em] text-cyan-100 sm:text-4xl">EXECUTIVE CONTROLS</p>
                <p className="mt-4 max-w-md text-sm leading-6 text-slate-400">Choose the operating lens first; the control cards, mission state, and detail actions respond as one command surface.</p>
              </div>
              <div className="grid content-start gap-4">
                <div className="border border-cyan-300/24 bg-cyan-300/10 p-6 shadow-[0_0_44px_rgba(34,211,238,0.10)]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-200">Active left-rail mode</p>
                  <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] text-white">{activeMode.label}</h3>
                  <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">{activeMode.summary}</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-4" aria-label="Hero command shortcuts">
                  {heroActions.map((item) => {
                    const isSelected = activeMode.id === item.modeId;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setActiveModeId(item.modeId)}
                        aria-pressed={isSelected}
                        className={`group border px-4 py-3 text-left font-mono text-[10px] uppercase tracking-[0.2em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70 ${isSelected ? "border-cyan-100 bg-cyan-300/18 text-cyan-50 shadow-[0_0_26px_rgba(34,211,238,0.22)]" : "border-cyan-300/20 bg-cyan-300/10 text-cyan-100 hover:border-cyan-200/70 hover:bg-cyan-300/18"}`}
                        title={item.helper}
                      >
                        <span className="block">{item.label}</span>
                        <span className={`mt-1 block text-[8px] tracking-[0.14em] ${isSelected ? "text-cyan-100" : "text-slate-500 group-hover:text-cyan-200/80"}`}>{item.helper}</span>
                      </button>
                    );
                  })}
                  <Link href="/reporting" className="group border border-cyan-300/45 bg-cyan-300/18 px-4 py-3 text-left font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-50 transition duration-300 hover:border-cyan-100 hover:bg-cyan-300/26 hover:shadow-[0_0_32px_rgba(34,211,238,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70">
                    <span className="flex items-center justify-between gap-2">Reports <ArrowUpRight className="h-4 w-4" /></span>
                    <span className="mt-1 block text-[8px] tracking-[0.14em] text-cyan-200/80">Email · PDF · XLS</span>
                  </Link>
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
            <section className={`relative overflow-hidden border border-cyan-300/25 bg-black/55 p-5 shadow-[0_30px_120px_rgba(0,255,255,0.08)] backdrop-blur-2xl transition-all duration-500 ${brainExpanded ? "ring-1 ring-cyan-200/40" : ""}`} aria-label="Interactive AI Core Operational Brain">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(34,211,238,0.22),transparent_32%),linear-gradient(145deg,rgba(8,47,73,0.48),transparent_45%)]" aria-hidden="true" />
              <div className="absolute -right-20 top-10 h-48 w-48 rounded-full bg-cyan-300/10 blur-3xl" aria-hidden="true" />
              <div className="relative flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-cyan-200/80">AI Core</p>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">Operational Brain</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setBrainExpanded((value) => !value)}
                  aria-expanded={brainExpanded}
                  className="group grid h-11 w-11 place-items-center border border-cyan-300/35 bg-cyan-300/10 text-cyan-100 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-100 hover:bg-cyan-300/20 hover:shadow-[0_0_32px_rgba(34,211,238,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70"
                  title={brainExpanded ? "Collapse AI intelligence layer" : "Open AI intelligence layer"}
                >
                  <ArrowUpRight className={`h-5 w-5 transition duration-300 ${brainExpanded ? "rotate-45" : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"}`} />
                </button>
              </div>

              <div className="relative mx-auto my-5 h-72 max-w-[340px] [perspective:1100px]" role="img" aria-label="Layered multi-dimensional AI intelligence core with animated signal orbits">
                <div className="absolute inset-0 [transform:rotateX(62deg)_rotateZ(-18deg)] [transform-style:preserve-3d]">
                  <div className="absolute inset-8 border border-cyan-300/25 bg-cyan-300/[0.025] shadow-[0_0_40px_rgba(34,211,238,0.16)]" />
                  <div className="absolute inset-14 border border-blue-300/20 bg-blue-400/[0.025] [transform:translateZ(42px)]" />
                  <div className="absolute inset-20 border border-white/20 bg-white/[0.025] [transform:translateZ(84px)]" />
                </div>
                <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/20 animate-[spin_26s_linear_infinite]" />
                <div className="absolute left-1/2 top-1/2 h-48 w-64 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-cyan-300/35 animate-[spin_18s_linear_infinite]" />
                <div className="absolute left-1/2 top-1/2 h-64 w-44 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-blue-200/25 animate-[spin_22s_linear_infinite_reverse]" />
                <div className="absolute inset-x-4 top-1/2 h-px bg-gradient-to-r from-transparent via-cyan-200 to-transparent opacity-80 shadow-[0_0_24px_rgba(103,232,249,0.8)]" />
                <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border border-cyan-200/30 bg-black/55 shadow-[0_0_70px_rgba(34,211,238,0.28)]">
                  <img src={holoCore} alt="Holographic intelligence core" className="h-full w-full scale-125 object-cover opacity-90 mix-blend-screen" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.36)_0%,rgba(34,211,238,0.12)_28%,transparent_62%)]" />
                </div>
                {["left-4 top-12", "right-4 top-16", "left-7 bottom-10", "right-10 bottom-8"].map((position, index) => (
                  <div key={position} className={`absolute ${position} h-3 w-3 border border-cyan-100/70 bg-cyan-200 shadow-[0_0_18px_rgba(103,232,249,0.75)]`}>
                    <span className="absolute -inset-2 border border-cyan-300/20" />
                    <span className="absolute left-5 top-1 h-px w-10 bg-gradient-to-r from-cyan-200/70 to-transparent" style={{ transform: `rotate(${index % 2 === 0 ? 18 : -24}deg)` }} />
                  </div>
                ))}
                <div className="absolute bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-2 border border-cyan-300/25 bg-black/70 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.22em] text-cyan-100 backdrop-blur-xl">
                  <Sparkles className="h-3.5 w-3.5" /> Dimensional Intelligence Active
                </div>
              </div>

              <div className="relative grid grid-cols-3 gap-2" role="tablist" aria-label="AI Core intelligence layers">
                {brainLayers.map((layer) => {
                  const LayerIcon = layer.icon;
                  const selected = activeBrainLayer.id === layer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setActiveBrainLayerId(layer.id);
                        setBrainExpanded(true);
                      }}
                      className={`grid gap-1 border px-2 py-2 text-left transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/60 ${selected ? "border-cyan-200/70 bg-cyan-300/15 text-cyan-50" : "border-white/10 bg-white/[0.035] text-slate-400 hover:border-cyan-300/40 hover:text-cyan-100"}`}
                    >
                      <LayerIcon className="h-4 w-4" />
                      <span className="font-mono text-[8px] uppercase tracking-[0.14em]">{layer.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="relative mt-4 border border-cyan-300/20 bg-slate-950/70 p-4">
                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 place-items-center border border-cyan-300/30 bg-cyan-300/10 text-cyan-100">
                    <ActiveBrainIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-cyan-200">Active intelligence layer</p>
                    <h4 className="mt-1 font-display text-xl font-semibold tracking-[-0.04em] text-white">{activeBrainLayer.headline}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{activeBrainLayer.copy}</p>
                  </div>
                </div>
                <div className={`grid overflow-hidden transition-all duration-500 ${brainExpanded ? "mt-4 max-h-48 opacity-100" : "max-h-0 opacity-0"}`}>
                  <div className="grid grid-cols-3 gap-2">
                    {activeBrainLayer.metrics.map(([label, value]) => (
                      <div key={label} className="border border-white/10 bg-white/[0.04] p-2">
                        <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-slate-500">{label}</p>
                        <p className="mt-1 font-mono text-sm font-semibold text-cyan-100">{value}</p>
                      </div>
                    ))}
                  </div>
                  <Link href="/controls/model-training" className="mt-3 flex items-center justify-between border border-cyan-300/35 bg-cyan-300/12 px-3 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-50 transition duration-300 hover:bg-cyan-300/20">
                    Open AI Core Detail <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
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
