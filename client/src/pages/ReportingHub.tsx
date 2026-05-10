// Design Philosophy: Swiss aerospace mission-control reporting workspace with graphite panels, cyan telemetry charts, print-ready executive analysis, and command-grade decision support.
import { useMemo, useState } from "react";
import { Link, useLocation, useParams } from "wouter";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  ClipboardCheck,
  Download,
  FileSpreadsheet,
  FileText,
  Gauge,
  Layers3,
  Mail,
  Printer,
  Radar,
  Send,
  TableProperties,
  TrendingUp,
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
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import {
  analysisTools,
  getControlsForSegment,
  getReportSegment,
  getTeamsForSegment,
  portfolioTrend,
  reportKpis,
  reportingSegments,
  teamComparisonRows,
} from "@/lib/reportingData";

const commandBridgeBg = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_command_bridge_bg-RrxnxN6ZQnDFzKKmAVEmsw.webp";
const metalTexture = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_metal_texture-QHpmSP6GtFjG4ZpkUoKZe2.webp";

const toneMap = {
  cyan: "border-cyan-300/22 bg-cyan-300/[0.075] text-cyan-100",
  emerald: "border-emerald-300/22 bg-emerald-300/[0.075] text-emerald-100",
  amber: "border-amber-300/24 bg-amber-300/[0.08] text-amber-100",
  blue: "border-blue-300/22 bg-blue-300/[0.075] text-blue-100",
};

const portfolioChartConfig = {
  value: { label: "Portfolio Value ($M)", color: "#67e8f9" },
  savings: { label: "Verified Savings ($M)", color: "#34d399" },
  confidence: { label: "Decision Confidence (%)", color: "#38bdf8" },
  risk: { label: "Risk Load", color: "#fbbf24" },
} satisfies ChartConfig;

const segmentChartConfig = {
  value: { label: "Coverage", color: "#22d3ee" },
} satisfies ChartConfig;

function ReportActionButton({ label, description }: { label: string; description: string }) {
  return (
    <button
      type="button"
      onClick={() => toast(label, { description })}
      className="group flex items-center justify-between gap-4 border border-cyan-300/24 bg-cyan-300/[0.075] px-4 py-3 text-left transition duration-300 hover:border-cyan-100/70 hover:bg-cyan-300/14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70"
    >
      <span>
        <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-200">{label}</span>
        <span className="mt-1 block text-xs leading-5 text-slate-400">{description}</span>
      </span>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-cyan-200 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  );
}

export default function ReportingHub() {
  const params = useParams<{ segment?: string }>();
  const [, navigate] = useLocation();
  const activeSegment = getReportSegment(params.segment);
  const segmentTeams = getTeamsForSegment(activeSegment);
  const segmentControls = getControlsForSegment(activeSegment);
  const [emailRecipient, setEmailRecipient] = useState("");
  const [emailSubject, setEmailSubject] = useState("");
  const [emailNote, setEmailNote] = useState("Please review the attached report package and confirm any leadership actions required before the next decision gate.");
  const [activeTask, setActiveTask] = useState({
    title: "Reporting action workbench ready",
    description: `Use any arrow-style reporting or analysis action to generate an execution packet for ${activeSegment.shortLabel}.`,
    steps: ["Select an action arrow", "Review source evidence", "Generate the decision output", "Export or send through the report controls"],
    output: "Awaiting action selection",
  });

  const defaultEmailSubject = `${activeSegment.label} · Report Package`;
  const reportSummaryLines = useMemo(
    () => [
      `${activeSegment.label}`,
      `Owner: ${activeSegment.owner}`,
      `Cadence: ${activeSegment.cadence}`,
      `Decision Question: ${activeSegment.decisionQuestion}`,
      `Primary Teams: ${segmentTeams.map((team) => team.label).join(", ")}`,
      `Connected Controls: ${segmentControls.map((control) => control.label).join(", ")}`,
      "",
      "Key Metrics:",
      ...activeSegment.kpis.map((kpi) => `- ${kpi.label}: ${kpi.value} (${kpi.delta})`),
      "",
      "Recommended Moves:",
      ...activeSegment.analysisBlocks.map((block) => `- ${block.title}: ${block.recommendedMove}`),
    ],
    [activeSegment, segmentControls, segmentTeams],
  );

  const handleEmailReport = () => {
    if (!emailRecipient.trim()) {
      toast("Recipient required", { description: "Enter at least one email address before queueing the report email." });
      return;
    }

    const subject = emailSubject.trim() || defaultEmailSubject;
    const body = [emailNote.trim(), "", ...reportSummaryLines].join("\n");
    window.location.href = `mailto:${encodeURIComponent(emailRecipient.trim())}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast("Email report prepared", { description: "Your email client is opening with the report summary populated." });
  };

  const handlePrintPdf = () => {
    toast("PDF-ready print view", { description: "Use the browser print dialog and choose Save as PDF to create the report package." });
    window.setTimeout(() => window.print(), 250);
  };

  const openReportingTask = (title: string, description: string, output: string) => {
    setActiveTask({
      title,
      description,
      output,
      steps: [
        `Load ${activeSegment.shortLabel} source metrics and connected controls.`,
        "Assemble findings, owner evidence, and operational dependencies.",
        `Generate the ${title.toLowerCase()} task packet for leadership review.`,
        "Use Email, Print/PDF, or XLS controls to distribute the completed packet.",
      ],
    });
    toast(title, { description: output });
  };

  const handleXlsDownload = () => {
    const sections = [
      ["Section", "Item", "Value", "Detail"],
      ...activeSegment.kpis.map((kpi) => ["KPI", kpi.label, kpi.value, `${kpi.delta} — ${kpi.interpretation}`]),
      ...activeSegment.mix.map((point) => ["Coverage Mix", point.name, `${point.value}%`, activeSegment.label]),
      ...activeSegment.analysisBlocks.map((block) => ["Analysis", block.title, block.finding, block.recommendedMove]),
      ...activeSegment.reportOutputs.map((output) => ["Report Output", output.title, output.format, `${output.audience} — ${output.contents}`]),
      ...segmentTeams.map((team) => ["Source Team", team.label, team.commandSignal, team.mission]),
      ...segmentControls.map((control) => ["Source Control", control.label, control.value, control.description]),
    ];

    const escapeCell = (value: string | number) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const tableRows = sections.map((row) => `<tr>${row.map((cell) => `<td>${escapeCell(cell)}</td>`).join("")}</tr>`).join("");
    const workbook = `<html><head><meta charset="UTF-8" /></head><body><table>${tableRows}</table></body></html>`;
    const blob = new Blob([workbook], { type: "application/vnd.ms-excel;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${activeSegment.id}-report-package.xls`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
    toast("XLS report downloaded", { description: `${activeSegment.shortLabel} data package exported as an Excel-compatible file.` });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#070a0d] text-slate-100 selection:bg-cyan-300/30 selection:text-cyan-50">
      <div className="fixed inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: `url(${commandBridgeBg})` }} aria-hidden="true" />
      <div className="fixed inset-0 opacity-[0.15] mix-blend-screen" style={{ backgroundImage: `url(${metalTexture})`, backgroundSize: "cover", backgroundPosition: "center" }} aria-hidden="true" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_76%_12%,rgba(32,211,238,0.23),transparent_30%),linear-gradient(115deg,rgba(7,10,13,0.98)_0%,rgba(7,10,13,0.80)_48%,rgba(7,10,13,0.98)_100%)]" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-screen w-full max-w-[1540px] gap-5 px-5 py-5 sm:px-7 lg:px-9">
        <header className="grid gap-4 border border-white/10 bg-black/42 px-5 py-4 backdrop-blur-2xl lg:grid-cols-[1fr_390px]">
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/" className="group grid h-12 w-12 place-items-center border border-cyan-300/35 bg-cyan-300/10 text-cyan-100 transition duration-300 hover:-translate-x-0.5 hover:border-cyan-100 hover:bg-cyan-300/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70" aria-label="Return to command panel">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div className="grid h-12 w-12 place-items-center border border-cyan-300/40 bg-cyan-300/10 shadow-[0_0_34px_rgba(34,211,238,0.18)]">
              <FileText className="h-6 w-6 text-cyan-200" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-cyan-200/80">Reporting + Analysis Systems</p>
              <h1 className="font-display text-3xl font-semibold uppercase tracking-[0.08em] text-white sm:text-4xl">Executive Reporting Hub</h1>
            </div>
          </div>

          <div className="grid gap-3">
            <label className="grid gap-1.5" htmlFor="report-segment-select">
              <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-slate-500">Report System Selector</span>
              <select
                id="report-segment-select"
                value={activeSegment.id}
                onChange={(event) => navigate(`/reporting/${event.target.value}`)}
                className="w-full border border-cyan-300/24 bg-slate-950/85 px-3 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-100 outline-none transition duration-300 hover:border-cyan-200/60 focus:border-cyan-100 focus:ring-2 focus:ring-cyan-300/30"
                aria-label="Select reporting system"
              >
                {reportingSegments.map((segment) => (
                  <option key={segment.id} value={segment.id} className="bg-slate-950 text-cyan-50">
                    {segment.label}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="flex items-center justify-center gap-3 border border-amber-200/55 bg-amber-300/18 px-4 py-4 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-amber-50 shadow-[0_0_30px_rgba(251,191,36,0.16)] transition duration-300 hover:border-amber-100 hover:bg-amber-300/28 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200/80"
              aria-label="Print this report or save it as PDF"
            >
              <Printer className="h-5 w-5" /> Print / Save PDF
            </button>
          </div>
        </header>

        <section className="grid gap-5 xl:grid-cols-[0.78fr_1.22fr]">
          <article className="relative overflow-hidden border border-cyan-300/20 bg-black/52 p-6 backdrop-blur-2xl">
            <div className="absolute left-6 top-6 h-16 w-16 border-l border-t border-cyan-200/35" aria-hidden="true" />
            <div className="absolute bottom-6 right-6 h-16 w-16 border-b border-r border-cyan-200/35" aria-hidden="true" />
            <div className="relative pt-16">
              <p className="font-mono text-[10px] uppercase tracking-[0.34em] text-cyan-200">{activeSegment.owner} · {activeSegment.cadence}</p>
              <h2 className="mt-4 font-display text-4xl font-semibold uppercase tracking-[0.06em] text-white sm:text-5xl">{activeSegment.shortLabel} Report</h2>
              <p className="mt-5 text-base leading-8 text-slate-300">{activeSegment.narrative}</p>
              <div className="mt-6 border border-cyan-300/22 bg-cyan-300/[0.075] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-200">Decision Question</p>
                <p className="mt-2 text-sm leading-6 text-cyan-50">{activeSegment.decisionQuestion}</p>
              </div>
            </div>
          </article>

          <div className="grid gap-4 sm:grid-cols-2">
            {reportKpis.map((kpi) => (
              <article key={kpi.label} className={`border p-5 backdrop-blur-xl ${toneMap[kpi.tone]}`}>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-70">{kpi.label}</p>
                <p className="mt-3 font-mono text-3xl font-semibold">{kpi.value}</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] opacity-75">{kpi.delta}</p>
                <p className="mt-3 text-sm leading-6 opacity-75">{kpi.interpretation}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-5 xl:grid-cols-[1.18fr_0.82fr]">
          <article className="border border-white/10 bg-black/45 p-5 backdrop-blur-2xl">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Portfolio Trend Analysis</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Value, savings, confidence, and risk movement</h3>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">A reporting-ready executive trend that connects financial outcomes to readiness and risk across six review gates.</p>
              </div>
              <TrendingUp className="h-6 w-6 shrink-0 text-cyan-200" />
            </div>
            <ChartContainer config={portfolioChartConfig} className="h-[320px] w-full aspect-auto">
              <RechartsAreaChart data={portfolioTrend} margin={{ left: 0, right: 12, top: 12, bottom: 0 }}>
                <defs>
                  <linearGradient id="portfolio-value" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-value)" stopOpacity={0.52} />
                    <stop offset="95%" stopColor="var(--color-value)" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="portfolio-confidence" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-confidence)" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="var(--color-confidence)" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <RechartsCartesianGrid vertical={false} stroke="rgba(148,163,184,0.18)" />
                <RechartsXAxis dataKey="period" tickLine={false} axisLine={false} tickMargin={10} />
                <RechartsYAxis tickLine={false} axisLine={false} tickMargin={8} width={38} />
                <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                <RechartsArea type="monotone" dataKey="value" stroke="var(--color-value)" fill="url(#portfolio-value)" strokeWidth={2.5} />
                <RechartsArea type="monotone" dataKey="confidence" stroke="var(--color-confidence)" fill="url(#portfolio-confidence)" strokeWidth={2} />
                <RechartsArea type="monotone" dataKey="risk" stroke="var(--color-risk)" fill="transparent" strokeWidth={2} />
              </RechartsAreaChart>
            </ChartContainer>
          </article>

          <article className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-2xl">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Report Coverage Mix</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">{activeSegment.label}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">How this report distributes analytical attention across supporting business needs.</p>
              </div>
              <BarChart3 className="h-6 w-6 shrink-0 text-cyan-200" />
            </div>
            <ChartContainer config={segmentChartConfig} className="h-[320px] w-full aspect-auto">
              <RechartsBarChart data={activeSegment.mix} layout="vertical" margin={{ left: 8, right: 12, top: 8, bottom: 0 }}>
                <RechartsCartesianGrid horizontal={false} stroke="rgba(148,163,184,0.16)" />
                <RechartsXAxis type="number" hide />
                <RechartsYAxis dataKey="name" type="category" tickLine={false} axisLine={false} tickMargin={8} width={116} />
                <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
                <RechartsBar dataKey="value" fill="var(--color-value)" radius={[0, 2, 2, 0]} />
              </RechartsBarChart>
            </ChartContainer>
          </article>
        </section>

        <section className="grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
          <div className="grid gap-4">
            {activeSegment.kpis.map((kpi) => (
              <article key={kpi.label} className={`border p-4 backdrop-blur-xl ${toneMap[kpi.tone]}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-70">{kpi.label}</p>
                    <p className="mt-2 font-mono text-3xl font-semibold">{kpi.value}</p>
                  </div>
                  <p className="border border-current/20 bg-black/20 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] opacity-80">{kpi.delta}</p>
                </div>
                <p className="mt-3 text-sm leading-6 opacity-75">{kpi.interpretation}</p>
              </article>
            ))}
          </div>

          <section className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-2xl">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Analysis Blocks</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Findings and recommended moves</h3>
              </div>
              <BrainCircuit className="h-6 w-6 text-cyan-200" />
            </div>
            <div className="grid gap-3">
              {activeSegment.analysisBlocks.map((block, index) => (
                <article key={block.title} className="grid gap-4 border border-cyan-300/18 bg-cyan-300/[0.055] p-4 sm:grid-cols-[54px_1fr]">
                  <div className="grid h-12 w-12 place-items-center border border-cyan-300/35 bg-black/35 font-mono text-sm text-cyan-100">0{index + 1}</div>
                  <div>
                    <h4 className="font-display text-xl font-semibold tracking-[-0.03em] text-white">{block.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{block.finding}</p>
                    <p className="mt-3 border-l border-cyan-300/35 pl-3 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-100">{block.recommendedMove}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </section>

        <section className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
          <article className="border border-white/10 bg-black/45 p-5 backdrop-blur-2xl">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Team Comparison Matrix</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Operational teams ranked by signal, risk, and action load</h3>
              </div>
              <TableProperties className="h-6 w-6 text-cyan-200" />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse text-left text-sm">
                <thead className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  <tr>
                    <th className="border-b border-white/10 py-3 pr-3">Team</th>
                    <th className="border-b border-white/10 py-3 pr-3">Primary Signal</th>
                    <th className="border-b border-white/10 py-3 pr-3">Leading Metric</th>
                    <th className="border-b border-white/10 py-3 pr-3">Trend</th>
                    <th className="border-b border-white/10 py-3 pr-3">Risks</th>
                    <th className="border-b border-white/10 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-slate-300">
                  {teamComparisonRows.map((row) => (
                    <tr key={row.slug} className="border-b border-white/5 transition duration-300 hover:bg-cyan-300/[0.045]">
                      <td className="py-3 pr-3 text-white"><Link href={`/teams/${row.slug}`} className="text-cyan-100 hover:text-cyan-50">{row.label}</Link></td>
                      <td className="py-3 pr-3">{row.commandSignal}</td>
                      <td className="py-3 pr-3 font-mono text-cyan-100">{row.leadingMetric}: {row.leadingValue}</td>
                      <td className="py-3 pr-3 font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-100">{row.trendScore}</td>
                      <td className="py-3 pr-3 font-mono text-[11px] uppercase tracking-[0.14em] text-amber-100">{row.riskCount}</td>
                      <td className="py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">{row.actionCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          <section className="grid gap-5">
            <article className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-xl">
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Source Systems</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Connected teams and controls</h3>
              <div className="mt-4 grid gap-3">
                {segmentTeams.map((team) => (
                  <Link key={team.slug} href={team.route} className="flex items-center justify-between border border-white/10 bg-white/[0.035] px-3 py-3 text-sm text-slate-300 transition duration-300 hover:border-cyan-300/45 hover:text-cyan-100">
                    <span>{team.label}</span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-cyan-100">Team</span>
                  </Link>
                ))}
                {segmentControls.map((control) => (
                  <Link key={control.slug} href={`/controls/${control.slug}`} className="flex items-center justify-between border border-white/10 bg-white/[0.035] px-3 py-3 text-sm text-slate-300 transition duration-300 hover:border-cyan-300/45 hover:text-cyan-100">
                    <span>{control.label}</span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-cyan-100">Control</span>
                  </Link>
                ))}
              </div>
            </article>

            <article className="border border-cyan-300/22 bg-cyan-300/[0.075] p-5 backdrop-blur-xl">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Reports Button</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Email, PDF, and XLS outputs</h3>
                </div>
                <FileSpreadsheet className="h-6 w-6 text-cyan-200" />
              </div>
              <div className="mt-4 grid gap-3">
                <label className="grid gap-1.5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-cyan-200/80">Email Recipients</span>
                  <input value={emailRecipient} onChange={(event) => setEmailRecipient(event.target.value)} placeholder="leadership@company.com" className="border border-cyan-300/20 bg-black/45 px-3 py-3 text-sm text-cyan-50 outline-none placeholder:text-slate-600 focus:border-cyan-100 focus:ring-2 focus:ring-cyan-300/25" />
                </label>
                <label className="grid gap-1.5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-cyan-200/80">Subject</span>
                  <input value={emailSubject} onChange={(event) => setEmailSubject(event.target.value)} placeholder={defaultEmailSubject} className="border border-cyan-300/20 bg-black/45 px-3 py-3 text-sm text-cyan-50 outline-none placeholder:text-slate-600 focus:border-cyan-100 focus:ring-2 focus:ring-cyan-300/25" />
                </label>
                <label className="grid gap-1.5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-cyan-200/80">Summary Preview</span>
                  <textarea value={emailNote} onChange={(event) => setEmailNote(event.target.value)} rows={4} className="resize-none border border-cyan-300/20 bg-black/45 px-3 py-3 text-sm leading-6 text-cyan-50 outline-none focus:border-cyan-100 focus:ring-2 focus:ring-cyan-300/25" />
                </label>
                <div className="grid gap-3 sm:grid-cols-3">
                  <button type="button" onClick={handleEmailReport} className="flex items-center justify-center gap-2 border border-cyan-300/35 bg-cyan-300/14 px-3 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-50 transition duration-300 hover:border-cyan-100 hover:bg-cyan-300/24 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70"><Mail className="h-4 w-4" /> Email</button>
                  <button type="button" onClick={handlePrintPdf} className="flex items-center justify-center gap-2 border border-amber-200/55 bg-amber-300/18 px-3 py-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-50 transition duration-300 hover:border-amber-100 hover:bg-amber-300/28 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200/80"><Printer className="h-4 w-4" /> Print / PDF</button>
                  <button type="button" onClick={handleXlsDownload} className="flex items-center justify-center gap-2 border border-cyan-300/35 bg-black/35 px-3 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-50 transition duration-300 hover:bg-cyan-300/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70"><FileSpreadsheet className="h-4 w-4" /> XLS</button>
                </div>
              </div>
            </article>
          </section>
        </section>

        <section id="reporting-action-workbench" className="grid gap-5 border border-amber-200/24 bg-amber-300/[0.065] p-5 backdrop-blur-2xl lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-amber-100">Action Workbench</p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">{activeTask.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">{activeTask.description}</p>
            <p className="mt-4 border border-amber-200/25 bg-black/35 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-100">Output: {activeTask.output}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {activeTask.steps.map((step, index) => (
              <article key={step} className="border border-white/10 bg-black/35 p-4">
                <span className="font-mono text-xs text-amber-100">0{index + 1}</span>
                <p className="mt-3 text-sm leading-6 text-slate-300">{step}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
          <article className="border border-white/10 bg-black/45 p-5 backdrop-blur-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Analysis Tool Suite</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Tools to develop next</h3>
              </div>
              <Layers3 className="h-6 w-6 text-cyan-200" />
            </div>
            <div className="mt-4 grid gap-3">
              {analysisTools.map((tool) => (
                <button
                  key={tool.title}
                  type="button"
                  onClick={() => openReportingTask(tool.title, tool.purpose, `${tool.output} Route: ${tool.routeHint}.`)}
                  className="grid gap-2 border border-white/10 bg-white/[0.035] p-4 text-left transition duration-300 hover:border-cyan-300/45 hover:bg-cyan-300/[0.055] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="font-display text-lg font-semibold tracking-[-0.03em] text-white">{tool.title}</span>
                    <Gauge className="h-4 w-4 text-cyan-200" />
                  </span>
                  <span className="text-sm leading-6 text-slate-400">{tool.purpose}</span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-cyan-100">Input: {tool.input}</span>
                </button>
              ))}
            </div>
          </article>

          <article className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-2xl">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Export-Ready Outputs</p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Reporting packages for decision rooms</h3>
              </div>
              <Printer className="h-6 w-6 text-cyan-200" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {activeSegment.reportOutputs.map((output) => (
                <article key={output.title} className="grid gap-3 border border-cyan-300/18 bg-cyan-300/[0.055] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-display text-xl font-semibold tracking-[-0.03em] text-white">{output.title}</h4>
                      <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-cyan-100">{output.format}</p>
                    </div>
                    <Download className="h-5 w-5 text-cyan-200" />
                  </div>
                  <p className="text-sm leading-6 text-slate-400">{output.contents}</p>
                  <p className="border-t border-white/10 pt-3 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-500">Audience: <span className="text-cyan-100">{output.audience}</span></p>
                </article>
              ))}
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button type="button" onClick={handlePrintPdf} className="flex items-center justify-center gap-2 border border-amber-200/55 bg-amber-300/18 px-5 py-4 font-mono text-xs font-semibold uppercase tracking-[0.24em] text-amber-50 shadow-[0_0_30px_rgba(251,191,36,0.12)] transition duration-300 hover:border-amber-100 hover:bg-amber-300/28 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200/80">
                <Printer className="h-4 w-4" /> Print / Save PDF
              </button>
              <button type="button" onClick={handleXlsDownload} className="flex items-center justify-center gap-2 border border-cyan-300/35 bg-black/35 px-5 py-4 font-mono text-xs uppercase tracking-[0.24em] text-cyan-50 transition duration-300 hover:bg-cyan-300/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70">
                <FileSpreadsheet className="h-4 w-4" /> Download XLS
              </button>
            </div>
          </article>
        </section>

        <section className="flex flex-wrap items-center justify-between gap-3 border border-white/10 bg-black/35 px-5 py-4 backdrop-blur-xl">
          <div className="flex items-center gap-3 text-sm text-slate-400">
            <Radar className="h-5 w-5 text-cyan-200" /> Reporting system is connected to team dashboards, executive controls, analysis tools, and export-ready outputs.
          </div>
          <Link href={`/reporting/${activeSegment.id}`} className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-100 hover:text-cyan-50">{activeSegment.label}</Link>
        </section>
      </div>
    </main>
  );
}
