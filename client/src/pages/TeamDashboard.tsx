// Design Philosophy: Swiss aerospace mission-control dashboard with dark graphite panels, cyan telemetry hierarchy, and role-specific executive command data.
import { Link, useLocation, useParams } from "wouter";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  Cpu,
  DatabaseZap,
  Headphones,
  Network,
  Orbit,
  RadioTower,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { defaultTeamDashboard, getTeamDashboard, teamDashboards } from "@/lib/teamData";

const commandBridgeBg = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_command_bridge_bg-RrxnxN6ZQnDFzKKmAVEmsw.webp";
const metalTexture = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_metal_texture-QHpmSP6GtFjG4ZpkUoKZe2.webp";

const iconMap = {
  "finance-roi": CircleDollarSign,
  "cto-leadership": Cpu,
  "operations-command": Orbit,
  sales: TrendingUp,
  "customer-service": Headphones,
  "data-center": DatabaseZap,
  "network-operations": Network,
  engineering: Zap,
  "data-ai-ml-ops": Sparkles,
  "product-growth": ShoppingBag,
  "security-compliance": ShieldCheck,
};

export default function TeamDashboard() {
  const params = useParams<{ slug?: string }>();
  const [, navigate] = useLocation();
  const dashboard = getTeamDashboard(params.slug);
  const TeamIcon = iconMap[dashboard.slug as keyof typeof iconMap] ?? Building2;

  return (
    <main className="min-h-screen overflow-hidden bg-[#070a0d] text-slate-100 selection:bg-cyan-300/30 selection:text-cyan-50">
      <div className="fixed inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: `url(${commandBridgeBg})` }} aria-hidden="true" />
      <div className="fixed inset-0 opacity-[0.16] mix-blend-screen" style={{ backgroundImage: `url(${metalTexture})`, backgroundSize: "cover", backgroundPosition: "center" }} aria-hidden="true" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_78%_16%,rgba(32,211,238,0.22),transparent_30%),linear-gradient(115deg,rgba(7,10,13,0.98)_0%,rgba(7,10,13,0.78)_48%,rgba(7,10,13,0.96)_100%)]" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-screen w-full max-w-[1500px] gap-5 px-5 py-5 sm:px-7 lg:px-9">
        <header className="grid gap-4 border border-white/10 bg-black/40 px-5 py-4 backdrop-blur-2xl lg:grid-cols-[1fr_360px]">
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/" className="group grid h-12 w-12 place-items-center border border-cyan-300/35 bg-cyan-300/10 text-cyan-100 transition duration-300 hover:-translate-x-0.5 hover:border-cyan-100 hover:bg-cyan-300/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70" aria-label="Return to command panel">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div className="grid h-12 w-12 place-items-center border border-cyan-300/40 bg-cyan-300/10 shadow-[0_0_34px_rgba(34,211,238,0.18)]">
              <TeamIcon className="h-6 w-6 text-cyan-200" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-cyan-200/80">Operational Team View</p>
              <h1 className="font-display text-3xl font-semibold uppercase tracking-[0.08em] text-white sm:text-4xl">{dashboard.shortLabel}</h1>
            </div>
          </div>

          <label className="relative grid gap-1.5" htmlFor="team-dashboard-select">
            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-slate-500">Command Lens Selector</span>
            <select
              id="team-dashboard-select"
              value={dashboard.slug}
              onChange={(event) => navigate(`/teams/${event.target.value}`)}
              className="w-full appearance-none border border-cyan-300/24 bg-slate-950/85 px-3 py-3 pr-10 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-100 outline-none transition duration-300 hover:border-cyan-200/60 focus:border-cyan-100 focus:ring-2 focus:ring-cyan-300/30"
              aria-label="Change operational team dashboard"
            >
              {teamDashboards.map((team) => (
                <option key={team.slug} value={team.slug} className="bg-slate-950 text-cyan-50">
                  {team.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute bottom-3.5 right-3 h-4 w-4 text-cyan-200" />
          </label>
        </header>

        <section className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative overflow-hidden border border-cyan-300/20 bg-black/52 p-6 backdrop-blur-2xl">
            <div className="absolute left-6 top-6 h-16 w-16 border-l border-t border-cyan-200/35" aria-hidden="true" />
            <div className="absolute bottom-6 right-6 h-16 w-16 border-b border-r border-cyan-200/35" aria-hidden="true" />
            <div className="relative max-w-2xl pt-16">
              <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-cyan-200">{dashboard.commandSignal}</p>
              <h2 className="mt-4 font-display text-4xl font-semibold uppercase tracking-[0.06em] text-white sm:text-5xl">{dashboard.commandTitle}</h2>
              <p className="mt-5 text-base leading-8 text-slate-300">{dashboard.mission}</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {dashboard.metrics.map((metric) => (
              <article key={metric.label} className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-xl transition duration-300 hover:border-cyan-300/45 hover:bg-slate-900/80">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">{metric.label}</p>
                <p className="mt-3 font-mono text-3xl font-semibold text-cyan-100">{metric.value}</p>
                <p className="mt-3 text-sm leading-6 text-slate-400">{metric.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="border border-white/10 bg-black/45 p-5 backdrop-blur-2xl">
            <div className="mb-5 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Priority Command Stack</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">What this team needs next</h3>
              </div>
              <Users className="h-6 w-6 text-cyan-200" />
            </div>
            <div className="grid gap-3">
              {dashboard.priorities.map((priority, index) => (
                <article key={priority.title} className="grid gap-4 border border-cyan-300/18 bg-cyan-300/[0.055] p-4 sm:grid-cols-[54px_1fr_150px]">
                  <div className="grid h-12 w-12 place-items-center border border-cyan-300/35 bg-black/35 font-mono text-sm text-cyan-100">0{index + 1}</div>
                  <div>
                    <h4 className="font-display text-xl font-semibold tracking-[-0.03em] text-white">{priority.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{priority.description}</p>
                  </div>
                  <div className="self-center border border-white/10 bg-black/30 px-3 py-2 text-left sm:text-right">
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">Owner Signal</p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-cyan-100">{priority.ownerSignal}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="grid gap-5">
            <section className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Watchlist Risks</p>
              <div className="mt-4 grid gap-3">
                {dashboard.risks.map((risk) => (
                  <div key={risk} className="flex items-center gap-3 border border-white/10 bg-white/[0.035] px-3 py-3">
                    <RadioTower className="h-4 w-4 text-cyan-200" />
                    <span className="text-sm text-slate-300">{risk}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="border border-cyan-300/22 bg-cyan-300/[0.075] p-5 backdrop-blur-xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Recommended Actions</p>
              <div className="mt-4 grid gap-3">
                {dashboard.actions.map((action) => (
                  <button key={action} type="button" className="group flex items-center justify-between gap-3 border border-cyan-300/20 bg-black/30 px-3 py-3 text-left transition duration-300 hover:border-cyan-100/70 hover:bg-cyan-300/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70">
                    <span className="flex items-center gap-3 text-sm text-cyan-50"><CheckCircle2 className="h-4 w-4 text-cyan-200" /> {action}</span>
                    <ArrowUpRight className="h-4 w-4 text-cyan-200 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                ))}
              </div>
            </section>
          </div>
        </section>

        {dashboard.slug !== defaultTeamDashboard.slug && (
          <Link href={defaultTeamDashboard.route} className="justify-self-start border border-cyan-300/24 bg-black/35 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-100 transition duration-300 hover:border-cyan-100 hover:bg-cyan-300/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70">
            Return to Finance Executive ROI
          </Link>
        )}
      </div>
    </main>
  );
}
