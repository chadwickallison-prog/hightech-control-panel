// Design Philosophy: Swiss aerospace mission-control reporting model with executive summaries, cross-team evidence, and export-ready analysis primitives.
import { controls, type ControlSlug } from "@/lib/controlData";
import { teamDashboards } from "@/lib/teamData";

export type ReportSegmentId = "executive" | "finance" | "technology" | "operations" | "customer" | "infrastructure" | "ai" | "security";

export type ReportKpi = {
  label: string;
  value: string;
  delta: string;
  interpretation: string;
  tone: "cyan" | "emerald" | "amber" | "blue";
};

export type PortfolioTrendPoint = {
  period: string;
  value: number;
  savings: number;
  confidence: number;
  risk: number;
};

export type SegmentMixPoint = {
  name: string;
  value: number;
};

export type ReportSegment = {
  id: ReportSegmentId;
  label: string;
  shortLabel: string;
  owner: string;
  cadence: string;
  decisionQuestion: string;
  narrative: string;
  primaryTeams: string[];
  controls: ControlSlug[];
  kpis: ReportKpi[];
  mix: SegmentMixPoint[];
  analysisBlocks: Array<{ title: string; finding: string; recommendedMove: string }>;
  reportOutputs: Array<{ title: string; format: string; audience: string; contents: string }>;
};

export type TeamComparisonRow = {
  slug: string;
  label: string;
  commandSignal: string;
  leadingMetric: string;
  leadingValue: string;
  trendScore: number;
  supportScore: number;
  riskCount: number;
  actionCount: number;
};

export type AnalysisTool = {
  title: string;
  purpose: string;
  input: string;
  output: string;
  routeHint: string;
};

export const reportKpis: ReportKpi[] = [
  {
    label: "Portfolio Value",
    value: "$8.7M",
    delta: "+$1.1M since last gate",
    interpretation: "Validated pipeline value tied to active pilots, automation programs, and executive ROI evidence.",
    tone: "cyan",
  },
  {
    label: "Verified Savings",
    value: "$1.4M",
    delta: "+9.4% review-cycle lift",
    interpretation: "Annualized cost avoidance supported by Finance evidence packs and operational workflow reductions.",
    tone: "emerald",
  },
  {
    label: "Risk Load",
    value: "31 signals",
    delta: "7 require leadership watch",
    interpretation: "Cross-team watchlist items from technology, operations, security, customer, and infrastructure dashboards.",
    tone: "amber",
  },
  {
    label: "Decision Confidence",
    value: "94%",
    delta: "+3 pts from baseline",
    interpretation: "Composite confidence from evidence coverage, release readiness, system health, and governance controls.",
    tone: "blue",
  },
];

export const portfolioTrend: PortfolioTrendPoint[] = [
  { period: "Gate 01", value: 3.9, savings: 0.6, confidence: 78, risk: 46 },
  { period: "Gate 02", value: 4.6, savings: 0.8, confidence: 82, risk: 42 },
  { period: "Gate 03", value: 5.4, savings: 1.0, confidence: 86, risk: 39 },
  { period: "Gate 04", value: 6.5, savings: 1.15, confidence: 89, risk: 35 },
  { period: "Gate 05", value: 7.6, savings: 1.28, confidence: 91, risk: 33 },
  { period: "Gate 06", value: 8.7, savings: 1.4, confidence: 94, risk: 31 },
];

export const segmentCoverage: SegmentMixPoint[] = [
  { name: "Finance", value: 18 },
  { name: "Technology", value: 17 },
  { name: "Operations", value: 15 },
  { name: "Customer", value: 13 },
  { name: "Infrastructure", value: 14 },
  { name: "AI", value: 12 },
  { name: "Security", value: 11 },
];

export const reportingSegments: ReportSegment[] = [
  {
    id: "executive",
    label: "Executive Portfolio Report",
    shortLabel: "Executive",
    owner: "Executive Committee",
    cadence: "Weekly decision review",
    decisionQuestion: "Where should leadership allocate attention, funding, and risk response this week?",
    narrative: "Combines value creation, savings evidence, risk pressure, readiness, and governance controls into one board-ready operating picture.",
    primaryTeams: ["finance-roi", "cto-leadership", "operations-command"],
    controls: ["roi-dashboard", "mlops-monitor", "quality-gates"],
    kpis: reportKpis,
    mix: segmentCoverage,
    analysisBlocks: [
      { title: "Decision velocity", finding: "Finance evidence and technology readiness are improving together, giving leadership a clearer gate decision path.", recommendedMove: "Use the next review to approve scaled pilots with verified savings and rollback coverage." },
      { title: "Portfolio risk", finding: "The cross-team risk load is declining, but cloud unit cost, architecture drift, and compliance evidence remain active watch items.", recommendedMove: "Assign executive owners to the seven watch items before increasing automation scope." },
      { title: "Operating leverage", finding: "Automation savings are proving out faster than customer-facing conversion metrics.", recommendedMove: "Prioritize reporting that connects automation impact to customer retention and expansion outcomes." },
    ],
    reportOutputs: [
      { title: "Executive decision memo", format: "Board-ready summary", audience: "CEO, CFO, CTO", contents: "Portfolio value, verified savings, open risks, funding decisions, and next review actions." },
      { title: "Weekly control report", format: "Operational scorecard", audience: "Leadership staff", contents: "Six executive controls, team readiness, exception owners, and trend deltas." },
    ],
  },
  {
    id: "finance",
    label: "Finance and ROI Analysis",
    shortLabel: "Finance",
    owner: "CFO + FP&A",
    cadence: "Funding gate review",
    decisionQuestion: "Which investments are producing measurable savings, margin protection, and payback confidence?",
    narrative: "Turns automation, pilot, and platform activity into finance-grade value attribution and scenario planning.",
    primaryTeams: ["finance-roi", "sales", "product-growth"],
    controls: ["roi-dashboard", "data-intake", "feature-factory"],
    kpis: [reportKpis[0], reportKpis[1], { label: "Payback Window", value: "7.5 mo", delta: "Inside target", interpretation: "Current investment recovery estimate from the Finance dashboard.", tone: "emerald" }, { label: "Budget Variance", value: "-3.2%", delta: "Cloud is the main pressure", interpretation: "Run-rate variance remains manageable but requires cost-per-decision monitoring.", tone: "amber" }],
    mix: [
      { name: "Automation Savings", value: 34 },
      { name: "Pipeline Expansion", value: 28 },
      { name: "Margin Protection", value: 22 },
      { name: "Risk Reduction", value: 16 },
    ],
    analysisBlocks: [
      { title: "Value attribution", finding: "Finance has enough supporting data to connect $1.4M in annualized savings to specific automation and rework reductions.", recommendedMove: "Lock the evidence pack before approving the next funding tranche." },
      { title: "Scenario planning", finding: "The expected adoption path keeps payback under eight months while the aggressive path increases cloud cost pressure.", recommendedMove: "Model conservative, expected, and aggressive adoption cases in the funding memo." },
      { title: "Margin protection", finding: "Cost-per-decision is the leading margin risk as inference and telemetry volumes expand.", recommendedMove: "Add a unit-economics threshold to every scaled workflow." },
    ],
    reportOutputs: [
      { title: "ROI evidence pack", format: "Finance workbook summary", audience: "CFO, FP&A, budget owners", contents: "Savings, payback, budget variance, pipeline value, and source evidence." },
      { title: "Funding gate brief", format: "Executive decision page", audience: "Investment committee", contents: "Approval options, constraints, expected return, and risk guardrails." },
    ],
  },
  {
    id: "technology",
    label: "Technology Leadership Analysis",
    shortLabel: "Technology",
    owner: "CTO + Architecture Council",
    cadence: "Sprint and release review",
    decisionQuestion: "Which architecture, delivery, and reliability decisions most affect roadmap confidence?",
    narrative: "Links roadmap confidence, release readiness, AI governance, architecture drift, and platform reliability into one leadership view.",
    primaryTeams: ["cto-leadership", "engineering", "data-ai-ml-ops"],
    controls: ["model-training", "mlops-monitor", "quality-gates"],
    kpis: [
      { label: "Roadmap Confidence", value: "92%", delta: "+14 pts over six sprints", interpretation: "Leadership confidence trend from the CTO dashboard.", tone: "cyan" },
      { label: "Release Readiness", value: "86%", delta: "4 pts below target", interpretation: "Rollback and observability signoff remain open before the next launch window.", tone: "amber" },
      { label: "AI Controls", value: "32 gates", delta: "Active", interpretation: "Governance, explainability, and promotion controls are operating across priority model paths.", tone: "emerald" },
      { label: "Critical Risks", value: "4", delta: "Leadership watch", interpretation: "Architecture, reliability, and governance risks requiring CTO review.", tone: "blue" },
    ],
    mix: [
      { name: "Platform Reliability", value: 30 },
      { name: "AI Governance", value: 25 },
      { name: "Architecture", value: 20 },
      { name: "Delivery", value: 25 },
    ],
    analysisBlocks: [
      { title: "Architecture drift", finding: "Two domains show integration drift that could slow automation scale if not resolved.", recommendedMove: "Open a focused architecture review with standards decisions and owners." },
      { title: "Release governance", finding: "Release readiness is strong but still below the 90% gate due to rollback and observability gaps.", recommendedMove: "Block expansion until signoff is visible in the release readiness matrix." },
      { title: "Autonomy boundary", finding: "AI controls are active, but the operating model needs clear human approval boundaries.", recommendedMove: "Approve autonomy tiers before adding new automated responses." },
    ],
    reportOutputs: [
      { title: "Technology risk report", format: "Leadership review", audience: "CTO, engineering directors", contents: "Architecture drift, release readiness, AI controls, and roadmap blockers." },
      { title: "Release confidence brief", format: "Go/no-go summary", audience: "Product and engineering leadership", contents: "Readiness score, rollback coverage, open defects, and launch recommendations." },
    ],
  },
  {
    id: "operations",
    label: "Operations Command Analysis",
    shortLabel: "Operations",
    owner: "Chief Operating Officer",
    cadence: "Daily operating review",
    decisionQuestion: "Where are throughput, incident readiness, and execution quality creating intervention demand?",
    narrative: "Builds an operating view from incident readiness, throughput, backlog, automation readiness, and action ownership.",
    primaryTeams: ["operations-command", "customer-service", "sales"],
    controls: ["data-intake", "quality-gates", "mlops-monitor"],
    kpis: [
      { label: "Throughput", value: "2.4M/hr", delta: "+11.8%", interpretation: "Data intake throughput supporting live operational reporting.", tone: "cyan" },
      { label: "Backlog", value: "18.2K", delta: "-6.4K", interpretation: "Queue pressure is improving but remains a planning signal.", tone: "emerald" },
      { label: "Open Alerts", value: "2", delta: "Low pressure", interpretation: "Current system-pulse state from the command panel.", tone: "blue" },
      { label: "Approvals", value: "4", delta: "Human review", interpretation: "Fast-action items requiring operator or executive approval.", tone: "amber" },
    ],
    mix: [
      { name: "Incident Readiness", value: 27 },
      { name: "Process Flow", value: 26 },
      { name: "Automation Queue", value: 24 },
      { name: "Exception Review", value: 23 },
    ],
    analysisBlocks: [
      { title: "Intervention demand", finding: "Operational load is stable, but human approvals are still constraining automation velocity.", recommendedMove: "Classify fast actions into safe auto-remediation, manager review, and executive approval lanes." },
      { title: "Backlog reduction", finding: "Backlog has improved as ingestion and workflow triage capacity increased.", recommendedMove: "Preserve this capacity through peak operating windows and reroute low-priority jobs." },
      { title: "Incident rhythm", finding: "Current alert pressure is low, making this a favorable window to test playbooks.", recommendedMove: "Run a tabletop recovery exercise before adding new critical workflows." },
    ],
    reportOutputs: [
      { title: "Daily operations report", format: "Shift handoff", audience: "Operations leaders", contents: "Throughput, backlog, incident readiness, approvals, and ownership queue." },
      { title: "Intervention analysis", format: "Process-improvement brief", audience: "COO, operations excellence", contents: "Bottlenecks, exception volume, automation candidates, and control recommendations." },
    ],
  },
  {
    id: "customer",
    label: "Customer and Growth Reporting",
    shortLabel: "Customer",
    owner: "Revenue + Customer Leadership",
    cadence: "Weekly commercial review",
    decisionQuestion: "Which customer signals should drive retention, expansion, and service quality decisions?",
    narrative: "Connects sales, customer service, product growth, and support evidence to explain where customer-facing value is increasing or at risk.",
    primaryTeams: ["sales", "customer-service", "product-growth"],
    controls: ["feature-factory", "roi-dashboard", "quality-gates"],
    kpis: [
      { label: "CRM Stream Health", value: "98.7%", delta: "+2.1%", interpretation: "Opportunity-stream health available for customer and revenue analysis.", tone: "emerald" },
      { label: "Support Feed", value: "94.5%", delta: "Needs upgrade", interpretation: "Support ticketing remains the most important customer-signal latency gap.", tone: "amber" },
      { label: "Reuse Rate", value: "61%", delta: "+8%", interpretation: "Reusable customer and adoption features are improving commercial analytics leverage.", tone: "cyan" },
      { label: "Qualified Value", value: "$8.7M", delta: "+$1.1M", interpretation: "Commercial value linked to pilot conversion and expansion paths.", tone: "blue" },
    ],
    mix: [
      { name: "Retention", value: 29 },
      { name: "Expansion", value: 27 },
      { name: "Service Quality", value: 24 },
      { name: "Adoption", value: 20 },
    ],
    analysisBlocks: [
      { title: "Customer latency", finding: "Support signals are useful but slower than other customer-facing streams.", recommendedMove: "Upgrade the support connector to event-based ingestion before service analytics are scaled." },
      { title: "Expansion evidence", finding: "Sales and product usage data can be joined to produce stronger expansion recommendations.", recommendedMove: "Prioritize feature families that connect adoption signals to qualified opportunity value." },
      { title: "Retention watch", finding: "Service-quality data should become a leading indicator in customer health reports.", recommendedMove: "Add escalation thresholds for delayed tickets and declining product usage." },
    ],
    reportOutputs: [
      { title: "Customer health report", format: "Account-risk summary", audience: "Customer success and sales leadership", contents: "Retention signals, service quality, usage movement, and expansion opportunities." },
      { title: "Growth analysis brief", format: "Revenue operating review", audience: "CRO, product growth", contents: "Pipeline value, adoption signals, conversion blockers, and recommended segments." },
    ],
  },
  {
    id: "infrastructure",
    label: "Infrastructure and Reliability Reporting",
    shortLabel: "Infrastructure",
    owner: "Infrastructure + Network Leadership",
    cadence: "Reliability review",
    decisionQuestion: "Where do capacity, latency, network reliability, and data-center readiness affect service posture?",
    narrative: "Combines infrastructure, network operations, data center, and MLOps signals to support capacity planning and reliability decisions.",
    primaryTeams: ["data-center", "network-operations", "operations-command"],
    controls: ["data-intake", "mlops-monitor", "feature-factory"],
    kpis: [
      { label: "Uptime", value: "99.98%", delta: "Stable", interpretation: "Current platform reliability posture from the command panel.", tone: "emerald" },
      { label: "Median Latency", value: "42 ms", delta: "-8 ms", interpretation: "Data movement latency supporting live reporting and AI operations.", tone: "cyan" },
      { label: "Replay Readiness", value: "86%", delta: "Target 95%", interpretation: "Recovery readiness should improve before higher-volume workload expansion.", tone: "amber" },
      { label: "Throughput", value: "2.4M/hr", delta: "+11.8%", interpretation: "Capacity is expanding while backlog pressure is falling.", tone: "blue" },
    ],
    mix: [
      { name: "Capacity", value: 31 },
      { name: "Latency", value: 26 },
      { name: "Recovery", value: 22 },
      { name: "Cost", value: 21 },
    ],
    analysisBlocks: [
      { title: "Capacity envelope", finding: "Current throughput can support near-term scale, but replay readiness is below the target threshold.", recommendedMove: "Expand replay capacity before peak telemetry and model-scoring events increase." },
      { title: "Latency posture", finding: "Median latency is improving, making real-time reporting more dependable.", recommendedMove: "Protect low-latency lanes for CRM, product telemetry, and operational incidents." },
      { title: "Cost pressure", finding: "Cloud unit costs remain the primary margin risk in the infrastructure layer.", recommendedMove: "Pair capacity planning with cost-per-decision thresholds." },
    ],
    reportOutputs: [
      { title: "Reliability posture report", format: "Infrastructure review", audience: "CTO, infrastructure leaders", contents: "Uptime, latency, replay readiness, capacity, and open reliability risks." },
      { title: "Capacity planning summary", format: "Planning worksheet", audience: "Infrastructure and finance", contents: "Demand trend, reserve capacity, cost thresholds, and recovery readiness." },
    ],
  },
  {
    id: "ai",
    label: "Data, AI, and Model Operations Reporting",
    shortLabel: "AI Ops",
    owner: "Data + AI Leadership",
    cadence: "Model governance review",
    decisionQuestion: "Which models, features, gates, and automation paths are ready for trusted scale?",
    narrative: "Brings model training, feature factory, quality gates, and MLOps signals together for governance, drift, and scale-readiness decisions.",
    primaryTeams: ["data-ai-ml-ops", "engineering", "cto-leadership"],
    controls: ["model-training", "feature-factory", "quality-gates", "mlops-monitor"],
    kpis: [
      { label: "Active Features", value: "184", delta: "+23", interpretation: "Reusable feature supply for models, dashboards, and decision services.", tone: "cyan" },
      { label: "Validation Pass", value: "99.1%", delta: "+0.7%", interpretation: "Certified data quality supports trusted model training and reporting.", tone: "emerald" },
      { label: "Rule Coverage", value: "91%", delta: "+5%", interpretation: "Coverage is improving but remains below the 97% target.", tone: "amber" },
      { label: "Decision Latency", value: "18 ms", delta: "Stable", interpretation: "AI decision routing remains responsive in the command environment.", tone: "blue" },
    ],
    mix: [
      { name: "Model Readiness", value: 28 },
      { name: "Feature Supply", value: 27 },
      { name: "Quality Controls", value: 25 },
      { name: "Drift Monitoring", value: 20 },
    ],
    analysisBlocks: [
      { title: "Model readiness", finding: "Data quality and feature reuse are trending positively, supporting scaled model operations.", recommendedMove: "Promote only models that satisfy quality, explainability, and rollback requirements." },
      { title: "Coverage gap", finding: "Rule coverage has improved but is still short of the executive target.", recommendedMove: "Focus new governance rules on high-volume telemetry and customer-facing features." },
      { title: "Automation governance", finding: "Decision latency is strong, but autonomy boundaries must remain visible.", recommendedMove: "Keep human approval gates for high-impact recommendations and regulated decisions." },
    ],
    reportOutputs: [
      { title: "AI governance report", format: "Model review packet", audience: "CTO, data science, governance", contents: "Model readiness, feature supply, rule coverage, drift, and approval boundaries." },
      { title: "MLOps health brief", format: "Operational scorecard", audience: "AI operations", contents: "Training status, quality gates, model drift, incidents, and promotion recommendations." },
    ],
  },
  {
    id: "security",
    label: "Security and Compliance Reporting",
    shortLabel: "Security",
    owner: "Security + Compliance Leadership",
    cadence: "Compliance evidence review",
    decisionQuestion: "Which policy, data protection, and compliance evidence gaps could block scale or increase enterprise risk?",
    narrative: "Consolidates policy gates, sensitive-data controls, lineage, AI approval boundaries, and compliance-ready evidence.",
    primaryTeams: ["security-compliance", "cto-leadership", "data-ai-ml-ops"],
    controls: ["quality-gates", "mlops-monitor", "model-training"],
    kpis: [
      { label: "Policy Gate Health", value: "100%", delta: "No exceptions", interpretation: "Sensitivity gate is currently enforcing permitted-use controls.", tone: "emerald" },
      { label: "Lineage Match", value: "98.4%", delta: "+1.2%", interpretation: "Lineage records are strong enough for audit-facing evidence packages.", tone: "cyan" },
      { label: "Quarantined", value: "8.3K", delta: "-1.9K", interpretation: "Exception volume is declining but still requires remediation playbooks.", tone: "amber" },
      { label: "AI Controls", value: "32 gates", delta: "Active", interpretation: "AI governance controls are visible across priority model paths.", tone: "blue" },
    ],
    mix: [
      { name: "Policy", value: 30 },
      { name: "Lineage", value: 25 },
      { name: "Audit Evidence", value: 24 },
      { name: "AI Controls", value: 21 },
    ],
    analysisBlocks: [
      { title: "Compliance evidence", finding: "Policy gates and lineage are strong enough to support audit-ready reporting.", recommendedMove: "Package lineage, quarantine, and AI-control evidence into a recurring compliance report." },
      { title: "Quarantine handling", finding: "Exception volume is declining but still creates remediation workload.", recommendedMove: "Automate quarantine release playbooks for clean exceptions." },
      { title: "AI control posture", finding: "Governed AI actions are visible, but decision boundaries must be reviewed before expansion.", recommendedMove: "Review autonomy boundary decisions with compliance before new automated actions launch." },
    ],
    reportOutputs: [
      { title: "Compliance evidence pack", format: "Audit-ready report", audience: "Security, legal, auditors", contents: "Policy gates, lineage, quarantine status, AI controls, and remediation owners." },
      { title: "Risk and controls report", format: "Executive risk summary", audience: "CISO, compliance committee", contents: "Control health, exceptions, risk severity, mitigation status, and required decisions." },
    ],
  },
];

export const teamComparisonRows: TeamComparisonRow[] = teamDashboards.map((team) => {
  const latestTrend = team.charts.trend[team.charts.trend.length - 1];
  const supportScore = Math.round(team.charts.distribution.reduce((sum, item) => sum + item.value, 0) / Math.max(team.charts.distribution.length, 1));

  return {
    slug: team.slug,
    label: team.label,
    commandSignal: team.commandSignal,
    leadingMetric: team.metrics[0]?.label ?? "Primary Metric",
    leadingValue: team.metrics[0]?.value ?? "Tracked",
    trendScore: Math.round(latestTrend?.primary ?? 0),
    supportScore,
    riskCount: team.risks.length,
    actionCount: team.actionDetails.length,
  };
});

export const analysisTools: AnalysisTool[] = [
  {
    title: "Executive Summary Builder",
    purpose: "Generate a board-ready narrative from value, risk, confidence, and control health.",
    input: "Portfolio KPIs, team comparison rows, and executive control telemetry.",
    output: "Decision memo with top findings, next moves, owners, and watch items.",
    routeHint: "Executive Portfolio Report",
  },
  {
    title: "Team Performance Analyzer",
    purpose: "Compare operational team signals and identify where leadership intervention is needed.",
    input: "Team metrics, trend scores, support mix, risk counts, and recommended actions.",
    output: "Team comparison table and ranked intervention queue.",
    routeHint: "Team Comparison",
  },
  {
    title: "Risk Evidence Mapper",
    purpose: "Translate risks into traceable evidence streams, mitigations, and accountable owners.",
    input: "Control risks, dashboard watchlists, quality gates, and compliance signals.",
    output: "Risk summary with severity, evidence, mitigation, and escalation readiness.",
    routeHint: "Risk Analytics",
  },
  {
    title: "Funding Gate Analyzer",
    purpose: "Support finance decisions by connecting value, payback, savings, cost pressure, and readiness.",
    input: "ROI dashboard, Finance team signals, pipeline value, savings evidence, and unit economics.",
    output: "Funding decision options with expected return, constraints, and approval criteria.",
    routeHint: "Finance and ROI Analysis",
  },
  {
    title: "Operational Trend Monitor",
    purpose: "Track whether readiness, throughput, and risk are improving across decision cycles.",
    input: "Portfolio trend points, throughput telemetry, release readiness, and incident indicators.",
    output: "Trend chart with movement commentary and actions for the next operating review.",
    routeHint: "Operations Command Analysis",
  },
];

export function getReportSegment(id?: string) {
  return reportingSegments.find((segment) => segment.id === id) ?? reportingSegments[0];
}

export function getTeamsForSegment(segment: ReportSegment) {
  return teamDashboards.filter((team) => segment.primaryTeams.includes(team.slug));
}

export function getControlsForSegment(segment: ReportSegment) {
  return controls.filter((control) => segment.controls.includes(control.slug));
}
