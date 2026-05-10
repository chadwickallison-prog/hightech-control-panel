// Design Philosophy: Swiss aerospace mission-control reporting tools with amber command emphasis, graphite panels, cyan evidence links, and compact executive workflow controls.
import { useMemo } from "react";
import { Link } from "wouter";
import { ArrowUpRight, Download, FileText, Mail, Printer, TableProperties } from "lucide-react";
import { toast } from "sonner";
import { reportingSegments, type ReportSegment, type ReportSegmentId } from "@/lib/reportingData";
import type { ControlSlug } from "@/lib/controlData";

const optionButtonClass = "flex items-center justify-center gap-2 border border-cyan-300/20 bg-black/35 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-cyan-100 transition duration-300 hover:border-cyan-100/70 hover:bg-cyan-300/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70";

function reportRoute(segment: ReportSegment) {
  return segment.id === "executive" ? "/reporting" : `/reporting/${segment.id}`;
}

function createReportRows(segment: ReportSegment) {
  return [
    ["Section", "Item", "Value", "Detail"],
    ...segment.kpis.map((kpi) => ["KPI", kpi.label, kpi.value, `${kpi.delta} — ${kpi.interpretation}`]),
    ...segment.mix.map((point) => ["Coverage Mix", point.name, `${point.value}%`, segment.label]),
    ...segment.analysisBlocks.map((block) => ["Analysis", block.title, block.finding, block.recommendedMove]),
    ...segment.reportOutputs.map((output) => ["Report Output", output.title, output.format, `${output.audience} — ${output.contents}`]),
  ];
}

function downloadSegmentWorkbook(segment: ReportSegment) {
  const escapeCell = (value: string | number) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const tableRows = createReportRows(segment).map((row) => `<tr>${row.map((cell) => `<td>${escapeCell(cell)}</td>`).join("")}</tr>`).join("");
  const workbook = `<html><head><meta charset="UTF-8" /></head><body><table>${tableRows}</table></body></html>`;
  const blob = new Blob([workbook], { type: "application/vnd.ms-excel;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `${segment.id}-report-tools-package.xls`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
  toast("XLS report downloaded", { description: `${segment.shortLabel} report data exported as an Excel-compatible workbook.` });
}

function emailSegmentReport(segment: ReportSegment) {
  const body = [
    `${segment.label}`,
    `Owner: ${segment.owner}`,
    `Cadence: ${segment.cadence}`,
    `Decision Question: ${segment.decisionQuestion}`,
    "",
    "Report Outputs:",
    ...segment.reportOutputs.map((output) => `- ${output.title}: ${output.contents}`),
    "",
    "Recommended Moves:",
    ...segment.analysisBlocks.map((block) => `- ${block.title}: ${block.recommendedMove}`),
  ].join("\n");

  window.location.href = `mailto:?subject=${encodeURIComponent(`${segment.label} · Report Tools`)}&body=${encodeURIComponent(body)}`;
  toast("Email report prepared", { description: "Your email client is opening with the selected page report summary populated." });
}

function printSegmentReport(segment: ReportSegment) {
  toast("PDF-ready print view", { description: `Use the browser print dialog to save the ${segment.shortLabel} report package as PDF.` });
  window.setTimeout(() => window.print(), 250);
}

export function ReportingToolsPanel({
  teamSlug,
  controlSlug,
  activeSegmentId,
  pageLabel,
  compact = false,
}: {
  teamSlug?: string;
  controlSlug?: ControlSlug;
  activeSegmentId?: ReportSegmentId;
  pageLabel: string;
  compact?: boolean;
}) {
  const pageSegments = useMemo(() => {
    const matches = reportingSegments.filter((segment) => {
      if (activeSegmentId) return segment.id === activeSegmentId;
      if (teamSlug) return segment.primaryTeams.includes(teamSlug);
      if (controlSlug) return segment.controls.includes(controlSlug);
      return true;
    });

    const withExecutive = activeSegmentId || matches.some((segment) => segment.id === "executive") ? matches : [reportingSegments[0], ...matches];
    return Array.from(new Map(withExecutive.map((segment) => [segment.id, segment])).values()).slice(0, compact ? 3 : 6);
  }, [activeSegmentId, compact, controlSlug, teamSlug]);

  return (
    <section className="border border-amber-300/28 bg-amber-300/[0.065] p-3 shadow-[0_0_34px_rgba(251,191,36,0.10)] backdrop-blur-xl" aria-label={`Create reporting tools for ${pageLabel}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-200/16 pb-3">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-amber-200">Create Reporting Tools</p>
          <p className="mt-1 text-xs leading-5 text-amber-50/75">Reports available for {pageLabel} with Email, Print/PDF, XLS, and analysis options.</p>
        </div>
        <FileText className="h-5 w-5 text-amber-100" />
      </div>

      <div className="mt-3 grid gap-3">
        {pageSegments.map((segment) => (
          <article key={segment.id} className="border border-white/10 bg-black/35 p-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-base font-semibold tracking-[-0.03em] text-white">{segment.shortLabel}</h3>
                <p className="mt-1 text-xs leading-5 text-slate-400">{segment.reportOutputs.map((output) => output.title).join(" · ")}</p>
              </div>
              <p className="shrink-0 border border-amber-200/25 bg-amber-300/10 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-amber-100">{segment.cadence}</p>
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-4">
              <Link href={reportRoute(segment)} className={optionButtonClass}>
                <ArrowUpRight className="h-3.5 w-3.5" /> Open
              </Link>
              <button type="button" onClick={() => emailSegmentReport(segment)} className={optionButtonClass}>
                <Mail className="h-3.5 w-3.5" /> Email
              </button>
              <button type="button" onClick={() => printSegmentReport(segment)} className="flex items-center justify-center gap-2 border border-amber-200/55 bg-amber-300/16 px-3 py-2 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-amber-50 transition duration-300 hover:border-amber-100 hover:bg-amber-300/26 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200/80">
                <Printer className="h-3.5 w-3.5" /> Print/PDF
              </button>
              <button type="button" onClick={() => downloadSegmentWorkbook(segment)} className={optionButtonClass}>
                <Download className="h-3.5 w-3.5" /> XLS
              </button>
            </div>
            {!compact && (
              <div className="mt-3 flex items-start gap-2 border-t border-white/10 pt-3 text-xs leading-5 text-slate-400">
                <TableProperties className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-200" />
                <span>{segment.analysisBlocks[0]?.recommendedMove ?? segment.decisionQuestion}</span>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
