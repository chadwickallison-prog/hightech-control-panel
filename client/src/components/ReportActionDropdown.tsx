// Design Philosophy: Swiss aerospace mission-control utility control with compact cyan telemetry framing, matching existing command-panel dropdown scale.
import { useMemo, useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

const REPORT_ACTIONS = [
  { value: "view", label: "View Reports" },
  { value: "email", label: "Email Current Report" },
  { value: "print", label: "Print / Save PDF" },
];

function getPageReportTitle(pathname: string) {
  if (pathname.startsWith("/map/")) return "Network Drill-Down Report";
  if (pathname === "/map") return "U.S. Network Health Report";
  if (pathname.startsWith("/tools/network")) return "Network Engineering Tools Report";
  if (pathname.startsWith("/teams/")) return "Operational Team Report";
  if (pathname.startsWith("/controls/")) return "Control Detail Report";
  if (pathname.startsWith("/reporting")) return "Executive Portfolio Report";
  return "Command Panel Report";
}

export default function ReportActionDropdown() {
  const [selectedAction, setSelectedAction] = useState("");
  const [location, navigate] = useLocation();
  const reportTitle = useMemo(() => getPageReportTitle(location), [location]);

  const handleAction = (action: string) => {
    setSelectedAction("");

    if (action === "view") {
      navigate("/reporting");
      toast("Opening report center", { description: "The reporting workspace is available from any page through this compact dropdown." });
      return;
    }

    if (action === "email") {
      const subject = `${reportTitle} · ${new Date().toLocaleDateString()}`;
      const body = [
        `Please review this report: ${reportTitle}`,
        "",
        `Source page: ${window.location.href}`,
        "",
        "Use the application report center for the full executive report package, or print this page to save a PDF snapshot.",
      ].join("\n");
      window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      toast("Email draft prepared", { description: "Your email client is opening with the current report link and context." });
      return;
    }

    if (action === "print") {
      toast("Print view ready", { description: "Choose a printer or Save as PDF in the browser print dialog." });
      window.setTimeout(() => window.print(), 250);
    }
  };

  return (
    <aside className="fixed right-[max(1.25rem,calc((100vw-1500px)/2+3.5rem))] top-[8.15rem] z-50 w-[min(250px,calc(100vw-2.5rem))] print:hidden" aria-label="Report actions">
      <label className="grid gap-1" htmlFor="global-report-action-select">
        <span className="text-right font-mono text-[8px] uppercase tracking-[0.22em] text-slate-500">Report Actions</span>
        <select
          id="global-report-action-select"
          value={selectedAction}
          onChange={(event) => handleAction(event.target.value)}
          className="w-full border border-cyan-300/24 bg-slate-950/88 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-cyan-100 outline-none backdrop-blur-2xl transition duration-300 hover:border-cyan-200/60 focus:border-cyan-100 focus:ring-2 focus:ring-cyan-300/30"
          aria-label="Choose report action"
        >
          <option value="" className="bg-slate-950 text-cyan-50">
            Report Options
          </option>
          {REPORT_ACTIONS.map((action) => (
            <option key={action.value} value={action.value} className="bg-slate-950 text-cyan-50">
              {action.label}
            </option>
          ))}
        </select>
      </label>
    </aside>
  );
}
