// Design Philosophy: Swiss aerospace mission-control interface with graphite command surfaces, cyan telemetry accents, and executive-grade operational clarity.
import { Activity, ArrowUpRight, BrainCircuit, DatabaseZap, Gauge, Layers3, Radar, ShieldCheck, SlidersHorizontal, TrendingUp, Zap } from "lucide-react";

const commandBridgeBg = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_command_bridge_bg-RrxnxN6ZQnDFzKKmAVEmsw.webp";
const holoCore = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_holo_core-NqzLWmUm8FVz9zbNDXSyum.webp";
const metalTexture = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_metal_texture-QHpmSP6GtFjG4ZpkUoKZe2.webp";

const controls = [
  {
    id: "01",
    label: "Data Intake",
    status: "Online",
    value: "2.4M",
    unit: "events/hr",
    icon: DatabaseZap,
    description: "Streams, batch imports, API feeds, and enterprise source connectors.",
    signal: 92,
  },
  {
    id: "02",
    label: "Quality Gates",
    status: "Guarded",
    value: "99.1%",
    unit: "pass rate",
    icon: ShieldCheck,
    description: "Schema validation, anomaly quarantine, lineage, and policy checks.",
    signal: 88,
  },
  {
    id: "03",
    label: "Feature Factory",
    status: "Building",
    value: "184",
    unit: "features",
    icon: Layers3,
    description: "Canonical signals for scoring, recommendations, pilots, and dashboards.",
    signal: 76,
  },
  {
    id: "04",
    label: "Model Training",
    status: "Active",
    value: "14",
    unit: "runs",
    icon: BrainCircuit,
    description: "Repeatable training, validation, explainability, and calibration cycles.",
    signal: 81,
  },
  {
    id: "05",
    label: "MLOps Monitor",
    status: "Stable",
    value: "0.03",
    unit: "drift",
    icon: Radar,
    description: "Registry, promotion gates, rollback readiness, drift, and retraining triggers.",
    signal: 94,
  },
  {
    id: "06",
    label: "ROI Dashboard",
    status: "Priority",
    value: "$8.7M",
    unit: "pipeline",
    icon: TrendingUp,
    description: "Executive impact view across savings, pilots, adoption, and revenue motion.",
    signal: 86,
  },
];

const telemetry = [
  ["Uptime", "99.98%"],
  ["Risk Index", "Low"],
  ["Signal Confidence", "94%"],
  ["Decision Latency", "18 ms"],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070a0d] text-slate-100 selection:bg-cyan-300/30 selection:text-cyan-50">
      <div
        className="fixed inset-0 bg-cover bg-center opacity-45"
        style={{ backgroundImage: `url(${commandBridgeBg})` }}
        aria-hidden="true"
      />
      <div
        className="fixed inset-0 opacity-[0.18] mix-blend-screen"
        style={{ backgroundImage: `url(${metalTexture})`, backgroundSize: "cover", backgroundPosition: "center" }}
        aria-hidden="true"
      />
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

        <div className="grid flex-1 gap-5 lg:grid-cols-[86px_1fr_360px]">
          <aside className="hidden flex-col items-center justify-between border border-white/10 bg-white/[0.035] py-5 backdrop-blur-xl lg:flex">
            <div className="grid gap-4">
              {[Activity, Gauge, Zap].map((Icon, index) => (
                <button key={index} className="grid h-12 w-12 place-items-center border border-white/10 bg-black/30 text-slate-300 transition duration-300 hover:border-cyan-300/60 hover:bg-cyan-300/10 hover:text-cyan-100" aria-label={`System rail item ${index + 1}`}>
                  <Icon className="h-5 w-5" />
                </button>
              ))}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.32em] text-slate-500 [writing-mode:vertical-rl]">Secure Ops Layer</div>
            <div className="h-12 w-1 bg-gradient-to-t from-cyan-300 via-white to-transparent" />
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
                <p className="max-w-xl text-sm leading-6 text-slate-300">
                  A polished standalone command surface that makes six core operating functions feel precise, fast, and boardroom-ready.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Live telemetry', 'Governed controls', 'Executive ROI'].map((item) => (
                    <span key={item} className="border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-100">{item}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {controls.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.id} className="group relative overflow-hidden border border-white/10 bg-slate-950/72 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.38)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-slate-900/86">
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
                  </article>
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
              <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.05em] text-white">Ready for pilot activation.</h3>
              <div className="mt-6 grid gap-3">
                {[
                  ["Governance", "Locked"],
                  ["Automation", "Primed"],
                  ["Executive View", "Synced"],
                  ["Revenue Path", "Mapped"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between border border-white/10 bg-white/[0.035] px-4 py-3">
                    <span className="text-sm text-slate-400">{label}</span>
                    <span className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-100">{value}</span>
                  </div>
                ))}
              </div>
              <button className="mt-6 w-full border border-cyan-300/35 bg-cyan-300/12 px-5 py-4 font-mono text-xs uppercase tracking-[0.24em] text-cyan-50 transition duration-300 hover:bg-cyan-300/20 hover:shadow-[0_0_32px_rgba(34,211,238,0.18)]">
                Activate Control Layer
              </button>
            </section>
          </aside>
        </div>
      </div>
    </main>
  );
}
