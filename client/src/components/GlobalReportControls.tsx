// Design Philosophy: Swiss aerospace mission-control utility rail with dark graphite fields, cyan selector telemetry, and amber executive output action.
import { Printer } from "lucide-react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { reportingSegments } from "@/lib/reportingData";

const getSegmentFromPath = (path: string) => {
  const [, base, segment] = path.split("/");
  if (base !== "reporting") {
    return reportingSegments[0]?.id ?? "portfolio";
  }
  return reportingSegments.some((item) => item.id === segment) ? segment : reportingSegments[0]?.id ?? "portfolio";
};

export default function GlobalReportControls() {
  const [location, navigate] = useLocation();
  const selectedSegment = getSegmentFromPath(location);

  const handlePrintPdf = () => {
    toast("PDF-ready print view", { description: "Use the browser print dialog and choose Save as PDF to create the current page package." });
    window.setTimeout(() => window.print(), 250);
  };

  return (
    <aside
      className="fixed right-4 top-4 z-50 grid w-[min(390px,calc(100vw-2rem))] gap-3 border border-cyan-300/12 bg-slate-950/18 p-0 backdrop-blur-[2px] sm:right-6 sm:top-5 sm:w-[min(390px,calc(100vw-3rem))] sm:gap-4 print:hidden"
      aria-label="Global report controls"
    >
      <label className="grid gap-2" htmlFor="global-report-segment-select">
        <span className="font-mono text-[10px] uppercase tracking-[0.44em] text-slate-500">Report System Selector</span>
        <select
          id="global-report-segment-select"
          value={selectedSegment}
          onChange={(event) => navigate(`/reporting/${event.target.value}`)}
          className="h-[64px] w-full border border-cyan-100/80 bg-slate-950/88 px-5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-50 outline outline-4 outline-cyan-300/18 transition duration-300 hover:border-cyan-50 focus:border-cyan-50 focus:ring-2 focus:ring-cyan-200/70 sm:h-[86px] sm:px-8 sm:text-[13px] sm:tracking-[0.24em]"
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
        className="flex h-[72px] items-center justify-center gap-4 border border-amber-200/60 bg-amber-300/18 px-5 font-mono text-[12px] font-semibold uppercase tracking-[0.22em] text-amber-50 shadow-[0_0_30px_rgba(251,191,36,0.12)] transition duration-300 hover:border-amber-100 hover:bg-amber-300/28 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200/80 sm:h-[108px] sm:gap-6 sm:px-6 sm:text-[14px] sm:tracking-[0.32em]"
        aria-label="Print this page or save it as PDF"
      >
        <Printer className="h-6 w-6 shrink-0 sm:h-8 sm:w-8" />
        <span>Print / Save PDF</span>
      </button>
    </aside>
  );
}
