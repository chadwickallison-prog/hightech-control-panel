// Design Philosophy: Swiss aerospace mission-control state page with city-level telemetry cards, hard-edged graphite panels, and color-coded incident semantics.
import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowUpRight, Building2, MapPinned, Network, RadioTower } from "lucide-react";
import { getNetworkState, getStateCities, healthTheme, type HealthStatus } from "@/lib/networkGeoData";

const commandBridgeBg = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_command_bridge_bg-RrxnxN6ZQnDFzKKmAVEmsw.webp";
const metalTexture = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_metal_texture-QHpmSP6GtFjG4ZpkUoKZe2.webp";
const healthOrder: HealthStatus[] = ["black", "red", "yellow"];

export default function StateDetail() {
  const params = useParams<{ stateCode?: string }>();
  const state = getNetworkState(params.stateCode);
  const cities = getStateCities(params.stateCode);

  if (!state) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#070a0d] px-6 text-slate-100">
        <section className="max-w-xl border border-red-300/40 bg-black/60 p-8 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-red-200">State Not Found</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-white">No telemetry model exists for this state route.</h1>
          <Link href="/map" className="mt-6 inline-flex border border-cyan-300/40 bg-cyan-300/10 px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-cyan-100 hover:border-cyan-100">Return to U.S. Map</Link>
        </section>
      </main>
    );
  }

  const theme = healthTheme[state.health];
  const counts = cities.reduce((acc, city) => ({ ...acc, [city.health]: acc[city.health] + 1 }), { black: 0, red: 0, yellow: 0 } as Record<HealthStatus, number>);

  return (
    <main className="min-h-screen overflow-hidden bg-[#070a0d] text-slate-100 selection:bg-cyan-300/30 selection:text-cyan-50">
      <div className="fixed inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${commandBridgeBg})` }} aria-hidden="true" />
      <div className="fixed inset-0 opacity-[0.11] mix-blend-screen" style={{ backgroundImage: `url(${metalTexture})`, backgroundSize: "cover", backgroundPosition: "center" }} aria-hidden="true" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(34,211,238,0.22),transparent_30%),linear-gradient(116deg,rgba(7,10,13,0.98)_0%,rgba(7,10,13,0.75)_52%,rgba(7,10,13,0.99)_100%)]" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-screen w-full max-w-[1500px] gap-5 px-5 py-5 sm:px-7 lg:px-9">
        <header className="grid gap-4 border border-cyan-300/24 bg-black/48 px-5 py-4 backdrop-blur-2xl lg:grid-cols-[1fr_auto]">
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/map" className="group grid h-12 w-12 place-items-center border border-cyan-300/35 bg-cyan-300/10 text-cyan-100 transition duration-300 hover:-translate-x-0.5 hover:border-cyan-100 hover:bg-cyan-300/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70" aria-label="Return to U.S. Network Map">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div className="grid h-12 w-12 place-items-center border border-cyan-300/40 bg-cyan-300/10 shadow-[0_0_34px_rgba(34,211,238,0.18)]">
              <MapPinned className="h-6 w-6 text-cyan-200" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-cyan-200/80">State Network Drill-Down</p>
              <h1 className="font-display text-3xl font-semibold uppercase tracking-[0.08em] text-white sm:text-4xl">{state.name} / {state.code}</h1>
            </div>
          </div>
          <div className="grid self-center border px-5 py-3 text-right" style={{ borderColor: theme.fill, backgroundColor: `${theme.fill}22` }}>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">State Health</p>
            <p className="font-mono text-sm uppercase tracking-[0.18em] text-white">{theme.label}</p>
          </div>
        </header>

        <section className="grid gap-5 xl:grid-cols-[1fr_360px]">
          <section className="grid gap-5">
            <article className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-2xl">
              <div className="grid gap-5 lg:grid-cols-[1fr_420px]">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-cyan-200">City-Level Incident Matrix</p>
                  <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] text-white">Open a city to inspect devices in its data-center footprint</h2>
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">This state page separates the national map into city operating zones. Each city card summarizes data-center count, device volume, incidents, and median edge latency before drilling into individual device rows.</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {[
                    ["Devices", state.deviceCount.toLocaleString()],
                    ["Cities", state.cityCount.toString()],
                    ["Incidents", state.incidentCount.toString()],
                  ].map(([label, value]) => (
                    <div key={label} className="border border-white/10 bg-white/[0.035] px-4 py-3">
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">{label}</p>
                      <p className="mt-1 font-mono text-xl text-cyan-100">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            <section className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
              {cities.map((city) => {
                const cityTheme = healthTheme[city.health];
                return (
                  <Link key={city.slug} href={`/map/${state.code.toLowerCase()}/${city.slug}`} className={`group grid min-h-[240px] gap-4 border bg-black/44 p-5 backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:border-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-100/80 ${cityTheme.border} ${cityTheme.glow}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-200">{city.region}</p>
                        <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">{city.name}</h3>
                      </div>
                      <span className="grid h-11 w-11 place-items-center border border-white/30" style={{ backgroundColor: cityTheme.fill }}><Building2 className="h-5 w-5 text-white mix-blend-difference" /></span>
                    </div>
                    <p className="text-sm leading-6 text-slate-400">{cityTheme.description}</p>
                    <div className="grid gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-slate-400">
                      <span className="flex items-center justify-between border border-white/10 bg-white/[0.035] px-3 py-2"><span>Data Centers</span><span className="text-cyan-100">{city.dataCenters}</span></span>
                      <span className="flex items-center justify-between border border-white/10 bg-white/[0.035] px-3 py-2"><span>Devices</span><span className="text-cyan-100">{city.devices}</span></span>
                      <span className="flex items-center justify-between border border-white/10 bg-white/[0.035] px-3 py-2"><span>Incidents</span><span className="text-cyan-100">{city.incidents}</span></span>
                      <span className="flex items-center justify-between border border-white/10 bg-white/[0.035] px-3 py-2"><span>Latency</span><span className="text-cyan-100">{city.latency} ms</span></span>
                    </div>
                    <span className="mt-auto flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-100">Open city devices <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
                  </Link>
                );
              })}
            </section>
          </section>

          <aside className="grid content-start gap-5">
            <article className="border border-cyan-300/22 bg-cyan-300/[0.07] p-5 backdrop-blur-2xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">City Health Count</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">{state.code} operating zones</h3>
                </div>
                <RadioTower className="h-6 w-6 text-cyan-200" />
              </div>
              <div className="mt-5 grid gap-3">
                {healthOrder.map((health) => (
                  <div key={health} className="flex items-center justify-between gap-3 border border-white/10 bg-black/28 px-3 py-3">
                    <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-300"><span className="h-3 w-3 border border-white/50" style={{ backgroundColor: healthTheme[health].fill }} />{healthTheme[health].label}</span>
                    <span className="font-mono text-xs text-cyan-100">{counts[health]}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="border border-white/10 bg-black/42 p-5 backdrop-blur-2xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Recommended Next Step</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Open highest-severity city</h3>
                </div>
                <Network className="h-6 w-6 text-cyan-200" />
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-400">Start with the first card in the city grid. Its health inherits the state severity and represents the active incident command zone for this simulation.</p>
              {cities[0] ? (
                <Link href={`/map/${state.code.toLowerCase()}/${cities[0].slug}`} className="mt-5 flex items-center justify-between border border-amber-200 bg-amber-300 px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-slate-950 hover:bg-amber-200">
                  Open {cities[0].region} <ArrowUpRight className="h-4 w-4" />
                </Link>
              ) : null}
            </article>
          </aside>
        </section>
      </div>
    </main>
  );
}
