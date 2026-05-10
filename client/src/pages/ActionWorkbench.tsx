// Design Philosophy: Swiss aerospace mission-control action workbench that converts every executive arrow card into a structured operational task surface.
import { Link, useParams } from "wouter";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Gauge,
  RadioTower,
  ShieldCheck,
  Users,
} from "lucide-react";
import { getTeamDashboard } from "@/lib/teamData";

const commandBridgeBg = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_command_bridge_bg-RrxnxN6ZQnDFzKKmAVEmsw.webp";
const metalTexture = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_metal_texture-QHpmSP6GtFjG4ZpkUoKZe2.webp";

const unslug = (value?: string) =>
  (value ?? "operational-task")
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default function ActionWorkbench() {
  const params = useParams<{ teamSlug?: string; actionSlug?: string }>();
  const dashboard = getTeamDashboard(params.teamSlug);
  const action = dashboard.actionDetails.find((item) => slugify(item.label) === params.actionSlug) ?? dashboard.actionDetails[0];
  const title = action?.label ?? unslug(params.actionSlug);
  const owner = action?.owner ?? "Operations";
  const impact = action?.impact ?? "Improves execution clarity";
  const status = action?.status ?? "Open";
  const detail = action?.detail ?? "Open a structured work packet for the selected operational action.";
  const evidence = dashboard.dataRows.slice(0, 4);

  const workflow = [
    { label: "Scope", copy: `Confirm the action intent for ${dashboard.shortLabel}: ${detail}` },
    { label: "Evidence", copy: "Review supporting metrics, risks, and data streams before assigning work." },
    { label: "Execute", copy: "Assign the owner, run the relevant operational checks, and capture decision evidence." },
    { label: "Report", copy: "Send the completed action summary to leadership through the Reporting Hub." },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#070a0d] text-slate-100 selection:bg-cyan-300/30 selection:text-cyan-50">
      <div className="fixed inset-0 bg-cover bg-center opacity-38" style={{ backgroundImage: `url(${commandBridgeBg})` }} aria-hidden="true" />
      <div className="fixed inset-0 opacity-[0.14] mix-blend-screen" style={{ backgroundImage: `url(${metalTexture})`, backgroundSize: "cover", backgroundPosition: "center" }} aria-hidden="true" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_78%_16%,rgba(32,211,238,0.22),transparent_30%),linear-gradient(115deg,rgba(7,10,13,0.98)_0%,rgba(7,10,13,0.78)_48%,rgba(7,10,13,0.96)_100%)]" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-screen w-full max-w-[1480px] gap-5 px-5 py-5 sm:px-7 lg:px-9">
        <header className="grid gap-4 border border-white/10 bg-black/45 px-5 py-4 backdrop-blur-2xl lg:grid-cols-[1fr_auto]">
          <div className="flex flex-wrap items-center gap-4">
            <Link href={dashboard.route} className="group grid h-12 w-12 place-items-center border border-cyan-300/35 bg-cyan-300/10 text-cyan-100 transition duration-300 hover:-translate-x-0.5 hover:border-cyan-100 hover:bg-cyan-300/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70" aria-label="Return to team dashboard">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div className="grid h-12 w-12 place-items-center border border-cyan-300/40 bg-cyan-300/10 shadow-[0_0_34px_rgba(34,211,238,0.18)]">
              <ClipboardCheck className="h-6 w-6 text-cyan-200" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-cyan-200/80">Operational Action Workbench</p>
              <h1 className="font-display text-3xl font-semibold uppercase tracking-[0.08em] text-white sm:text-4xl">{title}</h1>
            </div>
          </div>
          <Link href="/reporting" className="self-center border border-amber-200 bg-amber-300 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-950 transition duration-300 hover:bg-amber-200">
            Send To Reporting <ArrowUpRight className="ml-2 inline h-4 w-4" />
          </Link>
        </header>

        <section className="grid gap-5 xl:grid-cols-[0.92fr_1.08fr]">
          <article className="relative overflow-hidden border border-cyan-300/20 bg-black/52 p-6 backdrop-blur-2xl">
            <div className="absolute left-6 top-6 h-16 w-16 border-l border-t border-cyan-200/35" aria-hidden="true" />
            <div className="absolute bottom-6 right-6 h-16 w-16 border-b border-r border-cyan-200/35" aria-hidden="true" />
            <div className="relative max-w-3xl pt-16">
              <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-cyan-200">{dashboard.label}</p>
              <h2 className="mt-4 font-display text-4xl font-semibold uppercase tracking-[0.06em] text-white sm:text-5xl">Action packet</h2>
              <p className="mt-5 text-base leading-8 text-slate-300">{detail}</p>
            </div>
          </article>

          <div className="grid gap-4 sm:grid-cols-3">
            {[['Owner', owner, Users], ['Impact', impact, Gauge], ['Status', status, RadioTower]].map(([label, value, Icon]) => {
              const MetricIcon = Icon as typeof Users;
              return (
                <article key={label as string} className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-xl">
                  <MetricIcon className="h-6 w-6 text-cyan-200" />
                  <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">{label as string}</p>
                  <p className="mt-3 font-mono text-sm uppercase tracking-[0.14em] text-cyan-100">{value as string}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="grid gap-5 xl:grid-cols-[1fr_0.95fr]">
          <article className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-2xl">
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Execution Workflow</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Run the task behind the arrow</h3>
              </div>
              <ShieldCheck className="h-6 w-6 text-cyan-200" />
            </div>
            <div className="grid gap-3">
              {workflow.map((step, index) => (
                <div key={step.label} className="grid gap-4 border border-cyan-300/18 bg-cyan-300/[0.055] p-4 sm:grid-cols-[54px_1fr]">
                  <div className="grid h-12 w-12 place-items-center border border-cyan-300/35 bg-black/35 font-mono text-sm text-cyan-100">0{index + 1}</div>
                  <div>
                    <h4 className="font-display text-xl font-semibold tracking-[-0.03em] text-white">{step.label}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{step.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="border border-white/10 bg-black/45 p-5 backdrop-blur-2xl">
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Evidence Streams</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Data to review before execution</h3>
              </div>
              <FileText className="h-6 w-6 text-cyan-200" />
            </div>
            <div className="grid gap-3">
              {evidence.map((row) => (
                <div key={row.name} className="border border-white/10 bg-white/[0.035] px-4 py-3">
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-cyan-100">{row.name}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{row.type} · {row.signal} · {row.status}</p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="border border-cyan-300/22 bg-cyan-300/[0.075] p-5 backdrop-blur-xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Available Action Arrows</p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {dashboard.actionDetails.map((item) => (
              <Link key={item.label} href={`/tools/action/${dashboard.slug}/${slugify(item.label)}`} className="group flex items-center justify-between gap-4 border border-cyan-300/30 bg-black/35 px-4 py-3 transition duration-300 hover:border-cyan-100/70 hover:bg-cyan-300/14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70">
                <span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-100">{item.label}</span>
                  <span className="mt-1 block text-xs text-slate-500">{item.owner} · {item.status}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-cyan-200 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
