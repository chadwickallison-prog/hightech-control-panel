// Design Philosophy: Swiss aerospace mission-control detail pages with graphite command surfaces, cyan telemetry accents, and executive-grade operational clarity.
import { Link, useParams } from "wouter";
import { Activity, ArrowLeft, BrainCircuit, DatabaseZap, Gauge, Layers3, Radar, ShieldAlert, ShieldCheck, SlidersHorizontal, TrendingUp, Zap } from "lucide-react";
import { ReportingToolsPanel } from "@/components/ReportingToolsPanel";
import { controls, getControlBySlug, type ControlRecord, type ControlSlug } from "@/lib/controlData";

const commandBridgeBg = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_command_bridge_bg-RrxnxN6ZQnDFzKKmAVEmsw.webp";
const metalTexture = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_metal_texture-QHpmSP6GtFjG4ZpkUoKZe2.webp";

const iconMap = {
  DatabaseZap,
  ShieldCheck,
  Layers3,
  BrainCircuit,
  Radar,
  TrendingUp,
};

const toneMap = {
  cyan: "border-cyan-300/25 bg-cyan-300/10 text-cyan-100",
  emerald: "border-emerald-300/25 bg-emerald-300/10 text-emerald-100",
  amber: "border-amber-300/25 bg-amber-300/10 text-amber-100",
  blue: "border-blue-300/25 bg-blue-300/10 text-blue-100",
};

function Shell({ children, activeSlug }: { children: React.ReactNode; activeSlug?: ControlSlug }) {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070a0d] text-slate-100 selection:bg-cyan-300/30 selection:text-cyan-50">
      <div className="fixed inset-0 bg-cover bg-center opacity-35" style={{ backgroundImage: `url(${commandBridgeBg})` }} aria-hidden="true" />
      <div className="fixed inset-0 opacity-[0.15] mix-blend-screen" style={{ backgroundImage: `url(${metalTexture})`, backgroundSize: "cover", backgroundPosition: "center" }} aria-hidden="true" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(32,211,238,0.22),transparent_30%),linear-gradient(115deg,rgba(7,10,13,0.98)_0%,rgba(7,10,13,0.76)_48%,rgba(7,10,13,0.96)_100%)]" aria-hidden="true" />
      <div className="relative mx-auto min-h-screen w-full max-w-[1540px] px-5 py-5 sm:px-7 lg:px-9">
        <header className="mb-5 grid gap-4 border border-white/10 bg-black/40 px-5 py-4 backdrop-blur-2xl lg:grid-cols-[280px_1fr_560px]">
          <Link href="/" className="flex items-center gap-3 self-start transition duration-300 hover:text-cyan-100">
            <div className="grid h-12 w-12 place-items-center border border-cyan-300/40 bg-cyan-300/10 shadow-[0_0_34px_rgba(34,211,238,0.18)]">
              <SlidersHorizontal className="h-6 w-6 text-cyan-200" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-cyan-200/80">Nexus Control</p>
              <h1 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">Command Panel</h1>
            </div>
          </Link>
          <section className="hidden items-center justify-center self-start lg:flex">
            <div className="flex items-center gap-4 text-xs uppercase tracking-[0.26em] text-slate-300">
              <span className="h-px w-20 bg-gradient-to-r from-transparent to-cyan-300/70" />
              Detail Operations Console
              <span className="h-px w-20 bg-gradient-to-l from-transparent to-cyan-300/70" />
            </div>
          </section>
          <div className="grid gap-3 xl:grid-cols-[250px_1fr]">
            <nav className="grid grid-cols-2 gap-2 sm:grid-cols-3" aria-label="Control pages">
              {controls.map((control) => (
                <Link key={control.slug} href={`/controls/${control.slug}`} className={`border px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition duration-300 ${activeSlug === control.slug ? "border-cyan-300/50 bg-cyan-300/14 text-cyan-100" : "border-white/10 bg-white/[0.035] text-slate-400 hover:border-cyan-300/35 hover:text-cyan-100"}`}>
                  {control.id} {control.label}
                </Link>
              ))}
            </nav>
            {activeSlug && <ReportingToolsPanel controlSlug={activeSlug} pageLabel="this executive control" compact />}
          </div>
        </header>
        {children}
      </div>
    </main>
  );
}

function MetricPanel({ control }: { control: ControlRecord }) {
  const Icon = iconMap[control.icon];
  return (
    <section className="border border-cyan-300/20 bg-black/48 p-5 backdrop-blur-2xl">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="grid h-14 w-14 place-items-center border border-cyan-300/35 bg-cyan-300/10 text-cyan-100">
          <Icon className="h-7 w-7" />
        </div>
        <div className="text-right">
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-500">Control {control.id}</p>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.22em] text-cyan-100">{control.status}</p>
        </div>
      </div>
      <h2 className="font-display text-5xl font-semibold leading-none tracking-[-0.06em] text-white">{control.label}</h2>
      <p className="mt-4 text-sm leading-6 text-slate-300">{control.executiveSummary}</p>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="border border-white/10 bg-white/[0.035] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">Primary Signal</p>
          <p className="mt-2 font-mono text-3xl font-semibold text-cyan-100">{control.value}</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">{control.unit}</p>
        </div>
        <div className="border border-white/10 bg-white/[0.035] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">Health</p>
          <p className="mt-2 font-mono text-3xl font-semibold text-cyan-100">{control.health}</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">Signal {control.signal}%</p>
        </div>
      </div>
      <div className="mt-5 h-2 bg-white/10">
        <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-300 shadow-[0_0_18px_rgba(34,211,238,0.45)]" style={{ width: `${control.signal}%` }} />
      </div>
    </section>
  );
}

export default function ControlDetail() {
  const params = useParams<{ slug: string }>();
  const control = getControlBySlug(params.slug);

  if (!control) {
    return (
      <Shell>
        <section className="border border-white/10 bg-black/45 p-8 backdrop-blur-2xl">
          <Link href="/" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-100"><ArrowLeft className="h-4 w-4" /> Back to command panel</Link>
          <h2 className="mt-6 font-display text-4xl font-semibold tracking-[-0.05em] text-white">Control page not found.</h2>
        </section>
      </Shell>
    );
  }

  return (
    <Shell activeSlug={control.slug}>
      <div className="grid gap-5 lg:grid-cols-[380px_1fr]">
        <aside className="grid gap-5 lg:sticky lg:top-5 lg:self-start">
          <MetricPanel control={control} />
          <section className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-slate-500">Operating Charter</p>
            <p className="mt-3 text-sm leading-6 text-slate-300">{control.objective}</p>
            <div className="mt-5 grid gap-3">
              <div className="border border-white/10 bg-white/[0.035] p-3"><span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">Owner</span><p className="mt-1 text-sm text-white">{control.owner}</p></div>
              <div className="border border-white/10 bg-white/[0.035] p-3"><span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">Cadence</span><p className="mt-1 text-sm text-white">{control.cadence}</p></div>
            </div>
          </section>
        </aside>

        <section className="grid gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-black/45 p-5 backdrop-blur-2xl">
            <Link href="/" className="inline-flex items-center gap-2 border border-cyan-300/25 bg-cyan-300/10 px-4 py-3 font-mono text-xs uppercase tracking-[0.22em] text-cyan-100 transition duration-300 hover:bg-cyan-300/18"><ArrowLeft className="h-4 w-4" /> Overview</Link>
            <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
              <Activity className="h-4 w-4 text-cyan-200" /> Live telemetry profile
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {control.telemetry.map((item) => (
              <article key={item.label} className={`border p-4 ${toneMap[item.tone]}`}>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-70">{item.label}</p>
                <div className="mt-3 flex items-end justify-between gap-3">
                  <p className="font-mono text-3xl font-semibold">{item.value}</p>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] opacity-80">{item.delta}</p>
                </div>
              </article>
            ))}
          </div>

          <section className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-2xl">
              <div className="mb-4 flex items-center justify-between gap-3"><h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">Source and Service Health</h3><Gauge className="h-5 w-5 text-cyan-200" /></div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                  <thead className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500"><tr><th className="border-b border-white/10 py-3 pr-3">Name</th><th className="border-b border-white/10 py-3 pr-3">Type</th><th className="border-b border-white/10 py-3 pr-3">Health</th><th className="border-b border-white/10 py-3 pr-3">Volume</th><th className="border-b border-white/10 py-3">Latency</th></tr></thead>
                  <tbody className="text-slate-300">
                    {control.sources.map((source) => (
                      <tr key={source.name} className="border-b border-white/5"><td className="py-3 pr-3 text-white">{source.name}</td><td className="py-3 pr-3">{source.type}</td><td className="py-3 pr-3 font-mono text-cyan-100">{source.health}</td><td className="py-3 pr-3">{source.volume}</td><td className="py-3 font-mono text-slate-400">{source.latency}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-2xl">
              <div className="mb-4 flex items-center justify-between gap-3"><h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">KPI Targets</h3><Zap className="h-5 w-5 text-cyan-200" /></div>
              <div className="grid gap-3">
                {control.kpis.map((kpi) => (
                  <div key={kpi.label} className="border border-white/10 bg-white/[0.035] p-4">
                    <div className="flex items-center justify-between gap-3"><p className="text-sm text-slate-300">{kpi.label}</p><p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-100">Target {kpi.target}</p></div>
                    <p className="mt-2 font-mono text-2xl font-semibold text-white">{kpi.current}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="border border-white/10 bg-black/45 p-5 backdrop-blur-2xl">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">Operating Workflow</h3>
            <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              {control.workflow.map((step, index) => (
                <article key={step.phase} className="border border-white/10 bg-white/[0.035] p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-200">Phase {String(index + 1).padStart(2, "0")}</p>
                  <h4 className="mt-3 font-display text-xl font-semibold tracking-[-0.03em] text-white">{step.phase}</h4>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{step.detail}</p>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">{step.status}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="grid gap-5 xl:grid-cols-2">
            <div className="border border-amber-300/20 bg-amber-950/20 p-5 backdrop-blur-2xl">
              <div className="mb-4 flex items-center justify-between gap-3"><h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">Risk Register</h3><ShieldAlert className="h-5 w-5 text-amber-200" /></div>
              <div className="grid gap-3">
                {control.risks.map((risk) => (
                  <article key={risk.risk} className="border border-white/10 bg-black/25 p-4"><div className="flex items-center justify-between gap-3"><h4 className="font-display text-lg font-semibold text-white">{risk.risk}</h4><span className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-100">{risk.severity}</span></div><p className="mt-2 text-sm leading-6 text-slate-300">{risk.mitigation}</p></article>
                ))}
              </div>
            </div>

            <div className="border border-cyan-300/20 bg-cyan-950/10 p-5 backdrop-blur-2xl">
              <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">Automation Rules</h3>
              <div className="mt-4 grid gap-3">
                {control.automation.map((rule) => (
                  <article key={rule.rule} className="border border-white/10 bg-black/25 p-4"><h4 className="font-display text-lg font-semibold text-white">{rule.rule}</h4><p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-100">Trigger: {rule.trigger}</p><p className="mt-2 text-sm leading-6 text-slate-300">{rule.response}</p></article>
                ))}
              </div>
            </div>
          </section>

          <section className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-2xl">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.04em] text-white">Recommended Executive Actions</h3>
            <div className="mt-5 grid gap-3 lg:grid-cols-3">
              {control.actions.map((action) => (
                <article key={action.action} className="border border-white/10 bg-white/[0.035] p-4"><h4 className="font-display text-lg font-semibold leading-tight text-white">{action.action}</h4><p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-100">{action.owner} · {action.due}</p><p className="mt-3 text-sm leading-6 text-slate-400">{action.impact}</p></article>
              ))}
            </div>
          </section>
        </section>
      </div>
    </Shell>
  );
}
