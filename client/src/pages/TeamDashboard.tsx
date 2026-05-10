// Design Philosophy: Swiss aerospace mission-control dashboard with dark graphite panels, cyan telemetry hierarchy, data-rich graph surfaces, and role-specific executive command support.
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
  Gauge,
  Grid2X2,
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
import { toast } from "sonner";
import {
  Area as RechartsArea,
  AreaChart as RechartsAreaChart,
  Bar as RechartsBar,
  BarChart as RechartsBarChart,
  CartesianGrid as RechartsCartesianGrid,
  XAxis as RechartsXAxis,
  YAxis as RechartsYAxis,
} from "recharts";
import { ReportingToolsPanel } from "@/components/ReportingToolsPanel";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { defaultTeamDashboard, getTeamDashboard, teamDashboards, type TeamActionDetail } from "@/lib/teamData";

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

const signalToneMap = {
  cyan: "border-cyan-300/22 bg-cyan-300/[0.075] text-cyan-100",
  emerald: "border-emerald-300/22 bg-emerald-300/[0.075] text-emerald-100",
  amber: "border-amber-300/24 bg-amber-300/[0.08] text-amber-100",
  blue: "border-blue-300/22 bg-blue-300/[0.075] text-blue-100",
};

function ActionButton({ action }: { action: TeamActionDetail }) {
  return (
    <button
      type="button"
      onClick={() => toast(action.label, { description: `${action.detail} Owner: ${action.owner}. Impact: ${action.impact}.` })}
      className="group grid gap-3 border border-cyan-300/20 bg-black/30 px-3 py-3 text-left transition duration-300 hover:border-cyan-100/70 hover:bg-cyan-300/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70"
    >
      <span className="flex items-center justify-between gap-3 text-sm text-cyan-50">
        <span className="flex items-center gap-3"><CheckCircle2 className="h-4 w-4 text-cyan-200" /> {action.label}</span>
        <ArrowUpRight className="h-4 w-4 text-cyan-200 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
      <span className="text-xs leading-5 text-slate-400">{action.detail}</span>
      <span className="grid gap-2 border-t border-white/10 pt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500 sm:grid-cols-3">
        <span><span className="block text-slate-600">Owner</span><span className="text-cyan-100">{action.owner}</span></span>
        <span><span className="block text-slate-600">Impact</span><span className="text-cyan-100">{action.impact}</span></span>
        <span><span className="block text-slate-600">Status</span><span className="text-cyan-100">{action.status}</span></span>
      </span>
    </button>
  );
}

export default function TeamDashboard() {
  const params = useParams<{ slug?: string }>();
  const [, navigate] = useLocation();
  const dashboard = getTeamDashboard(params.slug);
  const TeamIcon = iconMap[dashboard.slug as keyof typeof iconMap] ?? Building2;
  const chartConfig = {
    primary: { label: dashboard.charts.primaryLabel, color: "#67e8f9" },
    secondary: { label: dashboard.charts.secondaryLabel, color: "#38bdf8" },
    value: { label: "Share", color: "#22d3ee" },
  } satisfies ChartConfig;
  const areaGradientId = `team-area-${dashboard.slug}`;

  return (
    <main className="min-h-screen overflow-hidden bg-[#070a0d] text-slate-100 selection:bg-cyan-300/30 selection:text-cyan-50">
      <div className="fixed inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: `url(${commandBridgeBg})` }} aria-hidden="true" />
      <div className="fixed inset-0 opacity-[0.16] mix-blend-screen" style={{ backgroundImage: `url(${metalTexture})`, backgroundSize: "cover", backgroundPosition: "center" }} aria-hidden="true" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_78%_16%,rgba(32,211,238,0.22),transparent_30%),linear-gradient(115deg,rgba(7,10,13,0.98)_0%,rgba(7,10,13,0.78)_48%,rgba(7,10,13,0.96)_100%)]" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-screen w-full max-w-[1500px] gap-5 px-5 py-5 sm:px-7 lg:px-9">
        <header className="grid gap-4 border border-white/10 bg-black/40 px-5 py-4 backdrop-blur-2xl lg:grid-cols-[1fr_560px]">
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

          <div className="grid gap-3 xl:grid-cols-[230px_1fr]">
            <label className="relative grid gap-1.5 self-start" htmlFor="team-dashboard-select">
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
            <ReportingToolsPanel teamSlug={dashboard.slug} pageLabel={dashboard.label} compact />
          </div>
        </header>

        <section className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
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

        <section className="grid gap-5 xl:grid-cols-[1.22fr_0.78fr]">
          <article className="border border-white/10 bg-black/45 p-5 backdrop-blur-2xl">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Trend Graph</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">{dashboard.charts.trendTitle}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">{dashboard.charts.trendDescription}</p>
              </div>
              <Gauge className="h-6 w-6 shrink-0 text-cyan-200" />
            </div>
            <ChartContainer config={chartConfig} className="h-[290px] w-full aspect-auto">
              <RechartsAreaChart data={dashboard.charts.trend} margin={{ left: 0, right: 8, top: 12, bottom: 0 }}>
                <defs>
                  <linearGradient id={`${areaGradientId}-primary`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.55} />
                    <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id={`${areaGradientId}-secondary`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-secondary)" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="var(--color-secondary)" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <RechartsCartesianGrid vertical={false} stroke="rgba(148,163,184,0.18)" />
                <RechartsXAxis dataKey="period" tickLine={false} axisLine={false} tickMargin={10} />
                <RechartsYAxis tickLine={false} axisLine={false} tickMargin={8} width={38} />
                <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                <RechartsArea type="monotone" dataKey="primary" stroke="var(--color-primary)" fill={`url(#${areaGradientId}-primary)`} strokeWidth={2.5} />
                <RechartsArea type="monotone" dataKey="secondary" stroke="var(--color-secondary)" fill={`url(#${areaGradientId}-secondary)`} strokeWidth={2} />
              </RechartsAreaChart>
            </ChartContainer>
          </article>

          <article className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-2xl">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Support Mix</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">{dashboard.charts.mixTitle}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{dashboard.charts.mixDescription}</p>
              </div>
              <Grid2X2 className="h-6 w-6 shrink-0 text-cyan-200" />
            </div>
            <ChartContainer config={chartConfig} className="h-[290px] w-full aspect-auto">
              <RechartsBarChart data={dashboard.charts.distribution} layout="vertical" margin={{ left: 8, right: 12, top: 8, bottom: 0 }}>
                <RechartsCartesianGrid horizontal={false} stroke="rgba(148,163,184,0.16)" />
                <RechartsXAxis type="number" hide />
                <RechartsYAxis dataKey="name" type="category" tickLine={false} axisLine={false} tickMargin={8} width={112} />
                <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                <RechartsBar dataKey="value" fill="var(--color-value)" radius={[0, 2, 2, 0]} />
              </RechartsBarChart>
            </ChartContainer>
          </article>
        </section>

        <section className="grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="grid gap-4">
            {dashboard.signals.map((signal) => (
              <article key={signal.label} className={`border p-4 backdrop-blur-xl ${signalToneMap[signal.tone]}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-70">{signal.label}</p>
                    <p className="mt-2 font-mono text-3xl font-semibold">{signal.value}</p>
                  </div>
                  <p className="border border-current/20 bg-black/20 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] opacity-80">{signal.target}</p>
                </div>
                <p className="mt-3 text-sm leading-6 opacity-75">{signal.detail}</p>
              </article>
            ))}
          </div>

          <section className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-2xl">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Supporting Data</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Evidence streams behind this team view</h3>
              </div>
              <DatabaseZap className="h-6 w-6 text-cyan-200" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <thead className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  <tr><th className="border-b border-white/10 py-3 pr-3">Stream</th><th className="border-b border-white/10 py-3 pr-3">Type</th><th className="border-b border-white/10 py-3 pr-3">Signal</th><th className="border-b border-white/10 py-3">Status</th></tr>
                </thead>
                <tbody className="text-slate-300">
                  {dashboard.dataRows.map((row) => (
                    <tr key={row.name} className="border-b border-white/5">
                      <td className="py-3 pr-3 text-white">{row.name}</td>
                      <td className="py-3 pr-3">{row.type}</td>
                      <td className="py-3 pr-3 font-mono text-cyan-100">{row.signal}</td>
                      <td className="py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">{row.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </section>

        <section className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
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
                {dashboard.actionDetails.map((action) => (
                  <ActionButton key={action.label} action={action} />
                ))}
                <Link href="/reporting" className="group flex items-center justify-between gap-4 border border-cyan-300/35 bg-black/35 px-4 py-3 text-left transition duration-300 hover:border-cyan-100/70 hover:bg-cyan-300/14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70">
                  <span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-200">Open Reporting System</span>
                    <span className="mt-1 block text-xs leading-5 text-slate-400">Compare this team against executive reports, risk analytics, and export-ready summaries.</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-cyan-200 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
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
