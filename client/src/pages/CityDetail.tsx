// Design Philosophy: Swiss aerospace mission-control data-center console with dense device telemetry, cyan scaffolding, and strict red/yellow/black health actions.
import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowUpRight, Building2, Cable, Cpu, RadioReceiver, ServerCog } from "lucide-react";
import { getCityDevices, getNetworkCity, getNetworkState, healthTheme, type HealthStatus } from "@/lib/networkGeoData";

const commandBridgeBg = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_command_bridge_bg-RrxnxN6ZQnDFzKKmAVEmsw.webp";
const metalTexture = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_metal_texture-QHpmSP6GtFjG4ZpkUoKZe2.webp";
const healthOrder: HealthStatus[] = ["black", "red", "yellow"];

export default function CityDetail() {
  const params = useParams<{ stateCode?: string; citySlug?: string }>();
  const state = getNetworkState(params.stateCode);
  const city = getNetworkCity(params.stateCode, params.citySlug);
  const devices = getCityDevices(params.stateCode, params.citySlug);

  if (!state || !city) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#070a0d] px-6 text-slate-100">
        <section className="max-w-xl border border-red-300/40 bg-black/60 p-8 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-red-200">City Not Found</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-white">No data-center model exists for this city route.</h1>
          <Link href={state ? `/map/${state.code.toLowerCase()}` : "/map"} className="mt-6 inline-flex border border-cyan-300/40 bg-cyan-300/10 px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-cyan-100 hover:border-cyan-100">Return to State Page</Link>
        </section>
      </main>
    );
  }

  const cityTheme = healthTheme[city.health];
  const counts = devices.reduce((acc, device) => ({ ...acc, [device.health]: acc[device.health] + 1 }), { black: 0, red: 0, yellow: 0 } as Record<HealthStatus, number>);

  return (
    <main className="min-h-screen overflow-hidden bg-[#070a0d] text-slate-100 selection:bg-cyan-300/30 selection:text-cyan-50">
      <div className="fixed inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url(${commandBridgeBg})` }} aria-hidden="true" />
      <div className="fixed inset-0 opacity-[0.11] mix-blend-screen" style={{ backgroundImage: `url(${metalTexture})`, backgroundSize: "cover", backgroundPosition: "center" }} aria-hidden="true" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_82%_16%,rgba(34,211,238,0.22),transparent_30%),linear-gradient(116deg,rgba(7,10,13,0.98)_0%,rgba(7,10,13,0.75)_52%,rgba(7,10,13,0.99)_100%)]" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-screen w-full max-w-[1560px] gap-5 px-5 py-5 sm:px-7 lg:px-9">
        <header className="grid gap-4 border border-cyan-300/24 bg-black/48 px-5 py-4 backdrop-blur-2xl lg:grid-cols-[1fr_auto]">
          <div className="flex flex-wrap items-center gap-4">
            <Link href={`/map/${state.code.toLowerCase()}`} className="group grid h-12 w-12 place-items-center border border-cyan-300/35 bg-cyan-300/10 text-cyan-100 transition duration-300 hover:-translate-x-0.5 hover:border-cyan-100 hover:bg-cyan-300/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70" aria-label="Return to state detail">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div className="grid h-12 w-12 place-items-center border border-cyan-300/40 bg-cyan-300/10 shadow-[0_0_34px_rgba(34,211,238,0.18)]">
              <ServerCog className="h-6 w-6 text-cyan-200" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-cyan-200/80">Data Center Device Drill-Down</p>
              <h1 className="font-display text-3xl font-semibold uppercase tracking-[0.08em] text-white sm:text-4xl">{city.name}</h1>
            </div>
          </div>
          <div className="grid self-center border px-5 py-3 text-right" style={{ borderColor: cityTheme.fill, backgroundColor: `${cityTheme.fill}22` }}>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-400">City Health</p>
            <p className="font-mono text-sm uppercase tracking-[0.18em] text-white">{cityTheme.label}</p>
          </div>
        </header>

        <section className="grid gap-5 xl:grid-cols-[1fr_360px]">
          <section className="grid gap-5">
            <article className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-2xl">
              <div className="grid gap-5 lg:grid-cols-[1fr_440px]">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-cyan-200">Device-Level Health Register</p>
                  <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] text-white">Inspect affected devices, alerts, and operational actions</h2>
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">The drill-down remains frontend-only while creating a realistic device register for the selected city. Rows are colored by device state and include handoff actions to network engineering tools.</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {[
                    ["Data Centers", city.dataCenters.toString()],
                    ["Modeled Devices", city.devices.toString()],
                    ["Open Incidents", city.incidents.toString()],
                    ["Median Latency", `${city.latency} ms`],
                  ].map(([label, value]) => (
                    <div key={label} className="border border-white/10 bg-white/[0.035] px-4 py-3">
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">{label}</p>
                      <p className="mt-1 font-mono text-xl text-cyan-100">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            <article className="overflow-hidden border border-cyan-300/20 bg-black/44 backdrop-blur-2xl">
              <div className="grid grid-cols-[minmax(180px,1.1fr)_minmax(130px,0.9fr)_minmax(150px,1fr)_110px_minmax(260px,1.3fr)_minmax(190px,1fr)] gap-0 border-b border-cyan-300/18 bg-cyan-300/[0.08] px-4 py-3 font-mono text-[9px] uppercase tracking-[0.16em] text-cyan-100 max-xl:hidden">
                <span>Device</span><span>Role</span><span>Data Center</span><span>Uptime</span><span>Alert</span><span>Action</span>
              </div>
              <div className="grid gap-0">
                {devices.map((device) => {
                  const deviceTheme = healthTheme[device.health];
                  return (
                    <div key={device.id} className="grid gap-3 border-b border-white/10 px-4 py-4 transition duration-300 hover:bg-cyan-300/[0.06] xl:grid-cols-[minmax(180px,1.1fr)_minmax(130px,0.9fr)_minmax(150px,1fr)_110px_minmax(260px,1.3fr)_minmax(190px,1fr)]" style={{ backgroundColor: `${deviceTheme.fill}16` }}>
                      <div>
                        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-white"><span className="h-3 w-3 border border-white/50" style={{ backgroundColor: deviceTheme.fill }} />{device.id}</p>
                        <p className="mt-1 font-mono text-[10px] text-slate-500">{device.ip}</p>
                      </div>
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-cyan-100">{device.role}</p>
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-slate-300">{device.dataCenter}</p>
                      <p className="font-mono text-xs text-slate-300">{device.uptime}</p>
                      <p className="text-xs leading-5 text-slate-400">{device.alert}</p>
                      <Link href={device.health === "yellow" ? "/tools/network/edge-capacity" : device.health === "red" ? "/tools/network/failover-check" : "/tools/network/route-map"} className="flex items-center justify-between self-start border border-amber-200 bg-amber-300 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-950 hover:bg-amber-200">
                        {device.action} <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            </article>
          </section>

          <aside className="grid content-start gap-5">
            <article className="border border-cyan-300/22 bg-cyan-300/[0.07] p-5 backdrop-blur-2xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Device Health Count</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">{city.region} devices</h3>
                </div>
                <Cpu className="h-6 w-6 text-cyan-200" />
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
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Data-Center Fabric</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">{city.dataCenters} active sites</h3>
                </div>
                <Building2 className="h-6 w-6 text-cyan-200" />
              </div>
              <div className="mt-5 grid gap-3">
                {Array.from({ length: city.dataCenters }, (_, index) => (
                  <div key={index} className="border border-white/10 bg-white/[0.035] px-3 py-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-100">{state.code}-{city.region}-DC{index + 1}</p>
                    <p className="mt-2 text-xs leading-5 text-slate-500">Segmented core, storage fabric, DNS, and telemetry devices are represented in the register.</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="border border-white/10 bg-black/42 p-5 backdrop-blur-2xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Operations Handoff</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Tool routing</h3>
                </div>
                <Cable className="h-6 w-6 text-cyan-200" />
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-400">Black devices route to the path map, red devices route to failover confidence, and yellow devices route to capacity planning so engineers can move from geography to execution.</p>
              <Link href="/tools/network" className="mt-5 flex items-center justify-between border border-cyan-300/35 bg-cyan-300/10 px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-cyan-100 hover:border-cyan-100 hover:bg-cyan-300/20">
                Open Network Tools <ArrowUpRight className="h-4 w-4" />
              </Link>
            </article>
          </aside>
        </section>
      </div>
    </main>
  );
}
