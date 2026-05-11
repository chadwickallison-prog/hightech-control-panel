// Design Philosophy: Swiss aerospace mission-control geography surface with dark graphite shell, cyan telemetry scaffolding, and red/yellow/black health semantics.
import { Link } from "wouter";
import { Activity, ArrowLeft, ArrowUpRight, CircleDot, MapPinned, Network, ServerCrash } from "lucide-react";
import { healthTheme, healthTotals, networkStates, stateSlug, type HealthStatus } from "@/lib/networkGeoData";

const commandBridgeBg = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_command_bridge_bg-RrxnxN6ZQnDFzKKmAVEmsw.webp";
const metalTexture = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_metal_texture-QHpmSP6GtFjG4ZpkUoKZe2.webp";

const healthOrder: HealthStatus[] = ["black", "red", "yellow"];

export default function USNetworkMap() {
  const totals = healthTotals();
  const criticalStates = networkStates.filter((state) => state.health !== "yellow");

  return (
    <main className="min-h-screen overflow-hidden bg-[#070a0d] text-slate-100 selection:bg-cyan-300/30 selection:text-cyan-50">
      <div className="fixed inset-0 bg-cover bg-center opacity-32" style={{ backgroundImage: `url(${commandBridgeBg})` }} aria-hidden="true" />
      <div className="fixed inset-0 opacity-[0.12] mix-blend-screen" style={{ backgroundImage: `url(${metalTexture})`, backgroundSize: "cover", backgroundPosition: "center" }} aria-hidden="true" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_72%_16%,rgba(34,211,238,0.22),transparent_30%),linear-gradient(116deg,rgba(7,10,13,0.98)_0%,rgba(7,10,13,0.78)_52%,rgba(7,10,13,0.99)_100%)]" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-screen w-full max-w-[1600px] gap-5 px-5 py-5 sm:px-7 lg:px-9">
        <header className="grid gap-4 border border-cyan-300/24 bg-black/48 px-5 py-4 backdrop-blur-2xl lg:grid-cols-[1fr_auto]">
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/tools/network" className="group grid h-12 w-12 place-items-center border border-cyan-300/35 bg-cyan-300/10 text-cyan-100 transition duration-300 hover:-translate-x-0.5 hover:border-cyan-100 hover:bg-cyan-300/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70" aria-label="Return to network tools">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div className="grid h-12 w-12 place-items-center border border-cyan-300/40 bg-cyan-300/10 shadow-[0_0_34px_rgba(34,211,238,0.18)]">
              <MapPinned className="h-6 w-6 text-cyan-200" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-cyan-200/80">National Network Health</p>
              <h1 className="font-display text-3xl font-semibold uppercase tracking-[0.08em] text-white sm:text-4xl">U.S. State Control Map</h1>
            </div>
          </div>
          <div className="grid gap-2 self-center sm:grid-cols-3">
            {[
              ["Devices", totals.devices.toLocaleString()],
              ["Incidents", totals.incidents.toLocaleString()],
              ["States", networkStates.length.toString()],
            ].map(([label, value]) => (
              <div key={label} className="border border-white/10 bg-white/[0.035] px-4 py-3 text-right">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">{label}</p>
                <p className="mt-1 font-mono text-lg text-cyan-100">{value}</p>
              </div>
            ))}
          </div>
        </header>

        <section className="grid gap-5 xl:grid-cols-[1fr_360px]">
          <article className="border border-cyan-300/22 bg-slate-950/72 p-4 backdrop-blur-2xl sm:p-5">
            <div className="mb-5 grid gap-4 border-b border-white/10 pb-5 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-cyan-200">Interactive State Tile Map</p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Click any state to open its city-level command page</h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">The map uses a deterministic frontend model to simulate national data-center health. Each separated state tile is color-coded by the most severe device condition detected in that state.</p>
              </div>
              <div className="grid content-start gap-2 sm:grid-cols-3 lg:grid-cols-1">
                {healthOrder.map((health) => (
                  <div key={health} className="flex items-center justify-between gap-3 border border-white/10 bg-black/28 px-3 py-2">
                    <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-300"><span className="h-3 w-3 border border-white/50" style={{ backgroundColor: healthTheme[health].fill }} />{healthTheme[health].label}</span>
                    <span className="font-mono text-xs text-cyan-100">{totals[health]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto border border-cyan-300/18 bg-black/36 p-3 sm:p-5">
              <div className="grid min-w-[980px] gap-1" style={{ gridTemplateColumns: "repeat(15, minmax(52px, 1fr))", gridTemplateRows: "repeat(7, minmax(58px, 1fr))" }}>
                {networkStates.map((state) => {
                  const theme = healthTheme[state.health];
                  return (
                    <Link
                      key={state.code}
                      href={`/map/${stateSlug(state.code)}`}
                      className={`group relative grid min-h-[58px] place-items-center border ${theme.border} ${theme.text} ${theme.glow} transition duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:border-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100/80`}
                      style={{ gridColumn: String(state.col), gridRow: String(state.row), backgroundColor: theme.fill }}
                      aria-label={`Open ${state.name} network health detail`}
                    >
                      <span className="absolute inset-0 border border-black/45" aria-hidden="true" />
                      <span className="relative font-display text-lg font-semibold tracking-[0.08em]">{state.code}</span>
                      <span className="relative font-mono text-[8px] uppercase tracking-[0.16em] opacity-85">{state.incidentCount} inc</span>
                      <ArrowUpRight className="absolute right-1.5 top-1.5 h-3.5 w-3.5 opacity-0 transition duration-300 group-hover:opacity-100" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </article>

          <aside className="grid content-start gap-5">
            <article className="border border-white/10 bg-black/48 p-5 backdrop-blur-2xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Mission Rollup</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Priority state incidents</h3>
                </div>
                <ServerCrash className="h-6 w-6 text-red-200" />
              </div>
              <div className="mt-5 grid gap-3">
                {criticalStates.slice(0, 9).map((state) => (
                  <Link key={state.code} href={`/map/${stateSlug(state.code)}`} className="grid gap-2 border border-white/10 bg-white/[0.035] px-3 py-3 transition duration-300 hover:border-cyan-200/60 hover:bg-cyan-300/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100/70">
                    <span className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em]"><span className="flex items-center gap-2 text-slate-300"><CircleDot className="h-3.5 w-3.5" style={{ color: healthTheme[state.health].fill }} />{state.name}</span><span className="text-cyan-100">{state.incidentCount} inc</span></span>
                    <span className="text-xs leading-5 text-slate-500">{state.deviceCount} devices · {state.latency} ms median edge latency</span>
                  </Link>
                ))}
              </div>
            </article>

            <article className="border border-cyan-300/22 bg-cyan-300/[0.07] p-5 backdrop-blur-2xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Operator Guidance</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Drill path</h3>
                </div>
                <Network className="h-6 w-6 text-cyan-200" />
              </div>
              <div className="mt-5 grid gap-3 text-sm leading-6 text-slate-300">
                <p><span className="font-mono text-cyan-100">01</span> Select a state tile to open its dedicated city health page.</p>
                <p><span className="font-mono text-cyan-100">02</span> Select a city to inspect generated data-center devices and alerts.</p>
                <p><span className="font-mono text-cyan-100">03</span> Use each device action as the handoff into route, failover, or capacity tooling.</p>
              </div>
            </article>

            <article className="border border-white/10 bg-black/42 p-5 backdrop-blur-2xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Health Semantics</p>
              <div className="mt-4 grid gap-3">
                {healthOrder.map((health) => (
                  <div key={health} className="border border-white/10 bg-white/[0.035] px-3 py-3">
                    <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-300"><span className="h-3 w-3 border border-white/50" style={{ backgroundColor: healthTheme[health].fill }} />{healthTheme[health].label}</p>
                    <p className="mt-2 text-xs leading-5 text-slate-500">{healthTheme[health].description}</p>
                  </div>
                ))}
              </div>
            </article>
          </aside>
        </section>
      </div>
    </main>
  );
}
