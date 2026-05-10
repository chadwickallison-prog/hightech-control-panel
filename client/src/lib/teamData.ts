// Design Philosophy: Swiss aerospace mission-control data model with executive clarity, role-specific signals, and high-contrast operational decision support.

export type TeamMetric = {
  label: string;
  value: string;
  detail: string;
};

export type TeamPriority = {
  title: string;
  description: string;
  ownerSignal: string;
};

export type TeamTrendPoint = {
  period: string;
  primary: number;
  secondary: number;
};

export type TeamDistributionPoint = {
  name: string;
  value: number;
};

export type TeamOperationalSignal = {
  label: string;
  value: string;
  target: string;
  detail: string;
  tone: "cyan" | "emerald" | "amber" | "blue";
};

export type TeamDataRow = {
  name: string;
  type: string;
  signal: string;
  status: string;
};

export type TeamActionDetail = {
  label: string;
  detail: string;
  owner: string;
  impact: string;
  status: string;
};

export type TeamCharts = {
  trendTitle: string;
  trendDescription: string;
  primaryLabel: string;
  secondaryLabel: string;
  mixTitle: string;
  mixDescription: string;
  trend: TeamTrendPoint[];
  distribution: TeamDistributionPoint[];
};

export type TeamDashboard = {
  slug: string;
  label: string;
  shortLabel: string;
  commandTitle: string;
  mission: string;
  commandSignal: string;
  route: string;
  metrics: TeamMetric[];
  charts: TeamCharts;
  signals: TeamOperationalSignal[];
  dataRows: TeamDataRow[];
  priorities: TeamPriority[];
  risks: string[];
  actions: string[];
  actionDetails: TeamActionDetail[];
};

export const teamDashboards: TeamDashboard[] = [
  {
    slug: "finance-roi",
    label: "Finance / Executive ROI",
    shortLabel: "Finance",
    commandTitle: "Executive ROI Command",
    mission: "Convert platform activity into financial visibility across savings, pipeline value, margin pressure, and investment timing.",
    commandSignal: "Capital efficiency and realized value",
    route: "/teams/finance-roi",
    metrics: [
      { label: "Pipeline Value", value: "$8.7M", detail: "Qualified value linked to active pilots and automation initiatives." },
      { label: "Cost Avoidance", value: "$1.4M", detail: "Annualized operational savings from prevented rework and reduced manual triage." },
      { label: "Budget Variance", value: "-3.2%", detail: "Current run-rate variance against the planned technology operating envelope." },
      { label: "Payback Window", value: "7.5 mo", detail: "Estimated time to recover current investment from validated value streams." },
    ],
    charts: {
      trendTitle: "ROI Evidence Trajectory",
      trendDescription: "Qualified value and verified savings across the last six executive review cycles.",
      primaryLabel: "Qualified Value ($M)",
      secondaryLabel: "Verified Savings ($M)",
      mixTitle: "Value Contribution Mix",
      mixDescription: "Where Finance should focus evidence collection, funding approval, and operating leverage.",
      trend: [
        { period: "Gate 01", primary: 3.9, secondary: 0.6 },
        { period: "Gate 02", primary: 4.6, secondary: 0.8 },
        { period: "Gate 03", primary: 5.4, secondary: 1.0 },
        { period: "Gate 04", primary: 6.5, secondary: 1.15 },
        { period: "Gate 05", primary: 7.6, secondary: 1.28 },
        { period: "Gate 06", primary: 8.7, secondary: 1.4 },
      ],
      distribution: [
        { name: "Automation Savings", value: 34 },
        { name: "Pipeline Expansion", value: 28 },
        { name: "Margin Protection", value: 22 },
        { name: "Risk Reduction", value: 16 },
      ],
    },
    signals: [
      { label: "Evidence Coverage", value: "86%", target: "Target 90%", detail: "Savings streams with source-level proof, executive owner, and review cadence.", tone: "cyan" },
      { label: "Funding Readiness", value: "Next Gate", target: "48 hr review", detail: "Decision package ready for funding approval once two pilot proofs are confirmed.", tone: "emerald" },
      { label: "Cost Watch", value: "Cloud +6%", target: "Hold +3%", detail: "Compute growth is the main variance pressure in the current operating envelope.", tone: "amber" },
    ],
    dataRows: [
      { name: "Automation Evidence Pack", type: "Savings", signal: "$1.4M annualized", status: "Validated" },
      { name: "Pilot Conversion Ledger", type: "Pipeline", signal: "$8.7M qualified", status: "In Review" },
      { name: "Cloud Unit Cost Model", type: "Margin", signal: "-3.2% variance", status: "Watch" },
      { name: "Funding Gate Memo", type: "Capital", signal: "7.5 mo payback", status: "Ready" },
    ],
    priorities: [
      { title: "Value attribution", description: "Tie every control improvement to a measurable financial outcome before scaling spend.", ownerSignal: "CFO + CTO" },
      { title: "Scenario modeling", description: "Compare conservative, expected, and aggressive adoption paths for the next investment gate.", ownerSignal: "Finance Ops" },
      { title: "Unit economics", description: "Watch infrastructure cost per decision, per workflow, and per customer-impacting event.", ownerSignal: "FP&A" },
    ],
    risks: ["Unverified savings assumptions", "Delayed pilot conversion", "Cloud cost creep"],
    actions: ["Review ROI evidence pack", "Approve next funding gate", "Flag margin-risk workflows"],
    actionDetails: [
      { label: "Review ROI evidence pack", detail: "Open the financial proof bundle for automation savings, conversion value, and avoided rework.", owner: "CFO + FP&A", impact: "Confirms spend confidence", status: "Ready" },
      { label: "Approve next funding gate", detail: "Authorize the next investment tranche once pilot conversion and savings evidence clears review.", owner: "Executive Committee", impact: "Accelerates validated scale", status: "Pending" },
      { label: "Flag margin-risk workflows", detail: "Escalate cost-per-decision workflows that are drifting above the approved margin envelope.", owner: "Finance Ops", impact: "Protects unit economics", status: "Watch" },
    ],
  },
  {
    slug: "cto-leadership",
    label: "CTO / Technology Leadership",
    shortLabel: "CTO",
    commandTitle: "Technology Leadership Command",
    mission: "Maintain architecture direction, delivery confidence, platform resilience, and AI governance posture from one executive lens.",
    commandSignal: "Roadmap confidence and technical risk",
    route: "/teams/cto-leadership",
    metrics: [
      { label: "Roadmap Confidence", value: "92%", detail: "Weighted confidence across platform, AI, security, and integration milestones." },
      { label: "Critical Risks", value: "4", detail: "Architecture, reliability, or governance risks requiring leadership review." },
      { label: "Release Readiness", value: "86%", detail: "Composite signal from QA, deployment, rollback, and adoption readiness." },
      { label: "Tech Debt Index", value: "Medium", detail: "Current pressure across legacy dependencies, brittle workflows, and code quality signals." },
    ],
    charts: {
      trendTitle: "Technology Confidence Curve",
      trendDescription: "Roadmap confidence compared against risk burn-down across leadership checkpoints.",
      primaryLabel: "Roadmap Confidence (%)",
      secondaryLabel: "Risk Burn-down (%)",
      mixTitle: "Technology Attention Mix",
      mixDescription: "Where CTO review capacity is concentrated across platform, AI, architecture, and delivery.",
      trend: [
        { period: "Sprint 01", primary: 78, secondary: 54 },
        { period: "Sprint 02", primary: 82, secondary: 59 },
        { period: "Sprint 03", primary: 84, secondary: 64 },
        { period: "Sprint 04", primary: 88, secondary: 69 },
        { period: "Sprint 05", primary: 90, secondary: 73 },
        { period: "Sprint 06", primary: 92, secondary: 76 },
      ],
      distribution: [
        { name: "Platform Reliability", value: 30 },
        { name: "AI Governance", value: 25 },
        { name: "Architecture", value: 20 },
        { name: "Delivery", value: 25 },
      ],
    },
    signals: [
      { label: "Architecture Drift", value: "2 domains", target: "Zero critical", detail: "Two integration seams need standards review before scaling automation boundaries.", tone: "amber" },
      { label: "Release Gate", value: "86%", target: "90%", detail: "Readiness is strong but rollback and observability signoff remain open.", tone: "cyan" },
      { label: "AI Controls", value: "32 gates", target: "Active", detail: "Policy, explainability, and promotion controls are live across priority model paths.", tone: "emerald" },
    ],
    dataRows: [
      { name: "Architecture Review Board", type: "Governance", signal: "4 decisions", status: "Active" },
      { name: "Release Readiness Matrix", type: "Delivery", signal: "86% ready", status: "Watch" },
      { name: "AI Autonomy Boundary", type: "Policy", signal: "32 gates", status: "Controlled" },
      { name: "Reliability Posture", type: "Platform", signal: "99.98%", status: "Green" },
    ],
    priorities: [
      { title: "Architecture governance", description: "Keep platform decisions aligned to scale, security, extensibility, and cost boundaries.", ownerSignal: "Architecture Council" },
      { title: "AI operating model", description: "Define where automation can act independently and where human approval remains mandatory.", ownerSignal: "AI Governance" },
      { title: "Delivery acceleration", description: "Remove cross-team blockers that delay high-value platform outcomes.", ownerSignal: "Engineering Leads" },
    ],
    risks: ["Model governance gaps", "Reliability regressions", "Cross-team dependency drag"],
    actions: ["Open architecture review", "Approve autonomy boundary", "Escalate roadmap blockers"],
    actionDetails: [
      { label: "Open architecture review", detail: "Launch a focused review on the two domains showing integration drift.", owner: "Architecture Council", impact: "Reduces scale risk", status: "Open" },
      { label: "Approve autonomy boundary", detail: "Confirm which AI actions can execute without human approval and which require command signoff.", owner: "CTO + Governance", impact: "Clarifies operating model", status: "Decision" },
      { label: "Escalate roadmap blockers", detail: "Move unresolved cross-team dependencies into the leadership blocker lane.", owner: "Engineering Leads", impact: "Protects roadmap confidence", status: "Active" },
    ],
  },
  {
    slug: "operations-command",
    label: "Operations Command",
    shortLabel: "Operations",
    commandTitle: "Operations Command Center",
    mission: "Coordinate incident readiness, process throughput, operating rhythm, and cross-functional execution quality.",
    commandSignal: "Operational throughput and intervention load",
    route: "/teams/operations-command",
    metrics: [
      { label: "SLA Posture", value: "99.98%", detail: "Service reliability posture across critical operational workflows." },
      { label: "Open Interventions", value: "18", detail: "Items requiring human review, approval, escalation, or workflow recovery." },
      { label: "Queue Health", value: "Stable", detail: "Backlog trend and processing capacity across active command queues." },
      { label: "Escalation Time", value: "11 min", detail: "Median time from alert detection to responsible-owner engagement." },
    ],
    charts: {
      trendTitle: "Throughput and Intervention Load",
      trendDescription: "Completed workflow throughput compared with open human interventions.",
      primaryLabel: "Workflow Throughput",
      secondaryLabel: "Interventions",
      mixTitle: "Operations Load Mix",
      mixDescription: "Demand concentration across incident response, approvals, recovery, and process tuning.",
      trend: [
        { period: "Shift 01", primary: 81, secondary: 26 },
        { period: "Shift 02", primary: 87, secondary: 23 },
        { period: "Shift 03", primary: 91, secondary: 21 },
        { period: "Shift 04", primary: 95, secondary: 20 },
        { period: "Shift 05", primary: 99, secondary: 18 },
        { period: "Shift 06", primary: 104, secondary: 18 },
      ],
      distribution: [
        { name: "Incident Review", value: 24 },
        { name: "Approval Queue", value: 31 },
        { name: "Workflow Recovery", value: 19 },
        { name: "Process Tuning", value: 26 },
      ],
    },
    signals: [
      { label: "Escalation Median", value: "11 min", target: "< 10 min", detail: "One shift is slightly above the command target and needs owner routing cleanup.", tone: "amber" },
      { label: "Queue Stability", value: "Stable", target: "Stable", detail: "Backlog remains within the operating band after automation-assisted triage.", tone: "emerald" },
      { label: "Ownership Clarity", value: "94%", target: "96%", detail: "Most open incidents have assigned owners, severity, and next actions.", tone: "cyan" },
    ],
    dataRows: [
      { name: "Command Queue", type: "Workflow", signal: "18 interventions", status: "Stable" },
      { name: "Incident Bridge", type: "Response", signal: "11 min median", status: "Watch" },
      { name: "Approval Path", type: "Controls", signal: "7 waiting", status: "Active" },
      { name: "Recovery Runbooks", type: "Resilience", signal: "96% current", status: "Ready" },
    ],
    priorities: [
      { title: "Incident discipline", description: "Keep ownership, severity, and recovery actions visible before customer impact expands.", ownerSignal: "Ops Lead" },
      { title: "Process throughput", description: "Reduce manual queue friction by isolating approval bottlenecks and repeated exceptions.", ownerSignal: "Operations" },
      { title: "Control synchronization", description: "Ensure teams act from the same source of truth during live operational shifts.", ownerSignal: "Command Desk" },
    ],
    risks: ["Unowned alerts", "Manual queue buildup", "Escalation fatigue"],
    actions: ["Assign queue owners", "Run incident posture scan", "Clear top approval bottlenecks"],
    actionDetails: [
      { label: "Assign queue owners", detail: "Attach accountable owners to all open intervention lanes before the next shift handoff.", owner: "Ops Lead", impact: "Reduces ambiguity", status: "Active" },
      { label: "Run incident posture scan", detail: "Inspect severity, customer impact, recovery readiness, and owner status for active incidents.", owner: "Command Desk", impact: "Improves readiness", status: "Ready" },
      { label: "Clear top approval bottlenecks", detail: "Move the highest-delay approval workflows into the fast-action path.", owner: "Operations", impact: "Increases throughput", status: "Queue" },
    ],
  },
  {
    slug: "sales",
    label: "Sales",
    shortLabel: "Sales",
    commandTitle: "Revenue Motion Command",
    mission: "Track qualified pipeline, deal risk, executive follow-up, and product proof points that accelerate revenue conversion.",
    commandSignal: "Pipeline quality and conversion motion",
    route: "/teams/sales",
    metrics: [
      { label: "Qualified Pipeline", value: "$12.4M", detail: "Active opportunity value with validated need, sponsor, and timing." },
      { label: "Deal Risk", value: "6", detail: "Opportunities with stalled next steps, missing sponsor alignment, or unresolved security concerns." },
      { label: "Win Momentum", value: "+14%", detail: "Quarter-over-quarter improvement in late-stage conversion velocity." },
      { label: "Executive Touches", value: "22", detail: "High-value account interactions requiring leadership follow-through." },
    ],
    charts: {
      trendTitle: "Pipeline Conversion Signal",
      trendDescription: "Qualified pipeline movement compared with late-stage win momentum.",
      primaryLabel: "Qualified Pipeline ($M)",
      secondaryLabel: "Win Momentum (%)",
      mixTitle: "Revenue Motion Mix",
      mixDescription: "How active commercial effort is distributed across proof, sponsor, security, and expansion work.",
      trend: [
        { period: "Wk 01", primary: 9.1, secondary: 6 },
        { period: "Wk 02", primary: 9.8, secondary: 7 },
        { period: "Wk 03", primary: 10.4, secondary: 9 },
        { period: "Wk 04", primary: 11.2, secondary: 11 },
        { period: "Wk 05", primary: 11.9, secondary: 13 },
        { period: "Wk 06", primary: 12.4, secondary: 14 },
      ],
      distribution: [
        { name: "Proof of Value", value: 32 },
        { name: "Sponsor Alignment", value: 24 },
        { name: "Security Review", value: 18 },
        { name: "Expansion", value: 26 },
      ],
    },
    signals: [
      { label: "Proof Pack", value: "12 ready", target: "15", detail: "Customer-facing evidence packs tied to active late-stage opportunities.", tone: "cyan" },
      { label: "Risked Deals", value: "6", target: "< 4", detail: "Economic buyer or technical-review gaps are slowing several deal paths.", tone: "amber" },
      { label: "Executive Follow-up", value: "22", target: "Same week", detail: "Leadership touches queued for sponsor alignment and timing confirmation.", tone: "blue" },
    ],
    dataRows: [
      { name: "Enterprise Pipeline", type: "Revenue", signal: "$12.4M", status: "Qualified" },
      { name: "Deal Risk Board", type: "Commercial", signal: "6 risks", status: "Watch" },
      { name: "Proof Library", type: "Enablement", signal: "12 ready", status: "Active" },
      { name: "Executive Follow-up", type: "Leadership", signal: "22 touches", status: "Queued" },
    ],
    priorities: [
      { title: "Risked-pipeline review", description: "Focus leadership attention on deals where technical proof or ROI evidence can unlock movement.", ownerSignal: "Sales Leadership" },
      { title: "Proof-point packaging", description: "Convert operational wins into customer-facing evidence for active opportunities.", ownerSignal: "Revenue Enablement" },
      { title: "Executive alignment", description: "Coordinate sponsor conversations around value, implementation confidence, and timing.", ownerSignal: "Account Teams" },
    ],
    risks: ["Stalled proof of value", "Weak economic buyer alignment", "Security review delays"],
    actions: ["Open deal-risk board", "Generate ROI proof pack", "Schedule executive follow-ups"],
    actionDetails: [
      { label: "Open deal-risk board", detail: "Review all opportunities with stalled next steps, security friction, or sponsor uncertainty.", owner: "Sales Leadership", impact: "Improves forecast quality", status: "Open" },
      { label: "Generate ROI proof pack", detail: "Package validated platform outcomes into customer-facing business case material.", owner: "Revenue Enablement", impact: "Accelerates conversion", status: "Ready" },
      { label: "Schedule executive follow-ups", detail: "Queue leadership outreach for high-value accounts requiring sponsor alignment.", owner: "Account Teams", impact: "Protects momentum", status: "Queued" },
    ],
  },
  {
    slug: "customer-service",
    label: "Customer Service",
    shortLabel: "Service",
    commandTitle: "Customer Service Command",
    mission: "Monitor service demand, satisfaction signals, escalation quality, and support workflows that affect retention.",
    commandSignal: "Customer health and support responsiveness",
    route: "/teams/customer-service",
    metrics: [
      { label: "CSAT Signal", value: "94%", detail: "Composite satisfaction indicator across resolved support interactions." },
      { label: "Open Escalations", value: "9", detail: "Priority customer issues requiring manager, engineering, or executive attention." },
      { label: "First Response", value: "8 min", detail: "Median response time for high-priority support requests." },
      { label: "Retention Risk", value: "Low", detail: "Current churn-risk posture for monitored accounts and service segments." },
    ],
    charts: {
      trendTitle: "Service Health Trend",
      trendDescription: "Customer satisfaction compared with response-time discipline across service periods.",
      primaryLabel: "CSAT (%)",
      secondaryLabel: "First Response (min)",
      mixTitle: "Support Demand Mix",
      mixDescription: "Service work distribution across escalations, defects, account health, and knowledge gaps.",
      trend: [
        { period: "Day 01", primary: 90, secondary: 12 },
        { period: "Day 02", primary: 91, secondary: 11 },
        { period: "Day 03", primary: 92, secondary: 10 },
        { period: "Day 04", primary: 93, secondary: 9 },
        { period: "Day 05", primary: 94, secondary: 8 },
        { period: "Day 06", primary: 94, secondary: 8 },
      ],
      distribution: [
        { name: "Escalations", value: 27 },
        { name: "Defect Themes", value: 24 },
        { name: "Account Health", value: 29 },
        { name: "Knowledge Gaps", value: 20 },
      ],
    },
    signals: [
      { label: "Escalation Aging", value: "9 open", target: "< 6", detail: "Aging queue needs manager review and engineering handoff cleanup.", tone: "amber" },
      { label: "Response Discipline", value: "8 min", target: "< 10 min", detail: "Priority support response remains inside the command target.", tone: "emerald" },
      { label: "Retention Watch", value: "Low", target: "Low", detail: "Monitored account risk remains contained after proactive follow-ups.", tone: "cyan" },
    ],
    dataRows: [
      { name: "Priority Support Queue", type: "Service", signal: "8 min", status: "Green" },
      { name: "Escalation Board", type: "Risk", signal: "9 open", status: "Watch" },
      { name: "Defect Theme Loop", type: "Product", signal: "4 recurring", status: "Active" },
      { name: "Retention Signals", type: "Customer", signal: "Low risk", status: "Stable" },
    ],
    priorities: [
      { title: "Escalation visibility", description: "Make urgent customer issues visible with owner, severity, and next action attached.", ownerSignal: "Support Ops" },
      { title: "Root-cause loops", description: "Feed recurring support themes into engineering and product prioritization.", ownerSignal: "Customer Success" },
      { title: "Retention protection", description: "Detect accounts where support friction threatens expansion or renewal confidence.", ownerSignal: "Success Leadership" },
    ],
    risks: ["Repeated defect themes", "Slow executive response", "Renewal-friction accounts"],
    actions: ["Prioritize escalations", "Open support trend review", "Notify account owners"],
    actionDetails: [
      { label: "Prioritize escalations", detail: "Move aging priority cases into a manager-owned resolution lane.", owner: "Support Ops", impact: "Protects customer trust", status: "Active" },
      { label: "Open support trend review", detail: "Route recurring themes to product and engineering with severity and account impact.", owner: "Customer Success", impact: "Reduces repeat demand", status: "Ready" },
      { label: "Notify account owners", detail: "Alert account teams when support friction overlaps renewal or expansion windows.", owner: "Success Leadership", impact: "Protects retention", status: "Queued" },
    ],
  },
  {
    slug: "data-center",
    label: "Data Center",
    shortLabel: "Data Center",
    commandTitle: "Data Center Operations",
    mission: "Oversee compute capacity, hardware health, facility signals, and recovery readiness for mission-critical infrastructure.",
    commandSignal: "Capacity, resilience, and facility posture",
    route: "/teams/data-center",
    metrics: [
      { label: "Compute Utilization", value: "76%", detail: "Current utilization across primary infrastructure pools." },
      { label: "Thermal Margin", value: "Safe", detail: "Cooling and heat envelope status for monitored zones." },
      { label: "Power Reserve", value: "31%", detail: "Available power headroom before facility or workload balancing actions." },
      { label: "Recovery Readiness", value: "Ready", detail: "Backup, failover, and restoration posture for critical workloads." },
    ],
    charts: {
      trendTitle: "Infrastructure Capacity Curve",
      trendDescription: "Compute utilization compared with power reserve across operating windows.",
      primaryLabel: "Compute Utilization (%)",
      secondaryLabel: "Power Reserve (%)",
      mixTitle: "Facility Attention Mix",
      mixDescription: "Infrastructure work distribution across compute, thermal, power, and recovery readiness.",
      trend: [
        { period: "Win 01", primary: 64, secondary: 39 },
        { period: "Win 02", primary: 67, secondary: 37 },
        { period: "Win 03", primary: 70, secondary: 35 },
        { period: "Win 04", primary: 72, secondary: 34 },
        { period: "Win 05", primary: 74, secondary: 32 },
        { period: "Win 06", primary: 76, secondary: 31 },
      ],
      distribution: [
        { name: "Compute", value: 35 },
        { name: "Thermal", value: 21 },
        { name: "Power", value: 24 },
        { name: "Recovery", value: 20 },
      ],
    },
    signals: [
      { label: "Capacity Headroom", value: "24%", target: "> 20%", detail: "Compute pools remain inside safe capacity but trend line needs procurement planning.", tone: "cyan" },
      { label: "Power Reserve", value: "31%", target: "> 25%", detail: "Facility reserve is healthy after workload balancing adjustments.", tone: "emerald" },
      { label: "Thermal Variance", value: "Safe", target: "Safe", detail: "Cooling envelope remains within tolerance across monitored zones.", tone: "blue" },
    ],
    dataRows: [
      { name: "Primary Compute Pool", type: "Capacity", signal: "76% used", status: "Watch" },
      { name: "Thermal Zones", type: "Facility", signal: "Safe", status: "Green" },
      { name: "Power Reserve", type: "Energy", signal: "31%", status: "Green" },
      { name: "Recovery Run", type: "Resilience", signal: "Ready", status: "Ready" },
    ],
    priorities: [
      { title: "Capacity planning", description: "Forecast compute, storage, and power needs before growth creates urgent constraints.", ownerSignal: "Infrastructure" },
      { title: "Facility health", description: "Track environmental conditions, power stability, and service-impacting anomalies.", ownerSignal: "Facilities" },
      { title: "Recovery assurance", description: "Keep backup verification, failover tests, and recovery objectives visible.", ownerSignal: "Reliability" },
    ],
    risks: ["Capacity saturation", "Cooling variance", "Backup verification gaps"],
    actions: ["Review capacity forecast", "Open facility health panel", "Validate failover readiness"],
    actionDetails: [
      { label: "Review capacity forecast", detail: "Inspect compute, storage, and power runway before the next demand step-up.", owner: "Infrastructure", impact: "Prevents saturation", status: "Ready" },
      { label: "Open facility health panel", detail: "Review cooling, power, and environmental variance across monitored zones.", owner: "Facilities", impact: "Protects uptime", status: "Open" },
      { label: "Validate failover readiness", detail: "Confirm backup integrity, recovery objectives, and failover execution evidence.", owner: "Reliability", impact: "Strengthens resilience", status: "Scheduled" },
    ],
  },
  {
    slug: "network-operations",
    label: "Network Operations",
    shortLabel: "Network",
    commandTitle: "Network Operations Command",
    mission: "Track latency, routing health, access reliability, and connectivity risk across enterprise and customer-facing systems.",
    commandSignal: "Connectivity quality and route resilience",
    route: "/teams/network-operations",
    metrics: [
      { label: "Core Latency", value: "18 ms", detail: "Median decision-path latency across monitored network routes." },
      { label: "Packet Loss", value: "0.03%", detail: "Measured loss across critical paths and backbone segments." },
      { label: "Route Health", value: "Green", detail: "Current posture for path stability, failover, and routing anomalies." },
      { label: "Edge Alerts", value: "3", detail: "Open network-edge issues requiring review or routing adjustment." },
    ],
    charts: {
      trendTitle: "Connectivity Quality Trace",
      trendDescription: "Core latency compared with packet-loss basis points across route intervals.",
      primaryLabel: "Core Latency (ms)",
      secondaryLabel: "Packet Loss (bps)",
      mixTitle: "Network Work Mix",
      mixDescription: "Connectivity effort across latency, edge saturation, access reliability, and failover confidence.",
      trend: [
        { period: "Hop 01", primary: 24, secondary: 8 },
        { period: "Hop 02", primary: 22, secondary: 6 },
        { period: "Hop 03", primary: 21, secondary: 5 },
        { period: "Hop 04", primary: 20, secondary: 4 },
        { period: "Hop 05", primary: 19, secondary: 3 },
        { period: "Hop 06", primary: 18, secondary: 3 },
      ],
      distribution: [
        { name: "Latency", value: 29 },
        { name: "Edge Capacity", value: 24 },
        { name: "Access", value: 21 },
        { name: "Failover", value: 26 },
      ],
    },
    signals: [
      { label: "Latency Median", value: "18 ms", target: "< 20 ms", detail: "Decision-path latency is inside the current operating target.", tone: "emerald" },
      { label: "Edge Alerts", value: "3", target: "< 2", detail: "Three edge issues need route tuning or capacity review.", tone: "amber" },
      { label: "Route Health", value: "Green", target: "Green", detail: "Route stability and failover posture are healthy across critical paths.", tone: "cyan" },
    ],
    dataRows: [
      { name: "Core Decision Path", type: "Latency", signal: "18 ms", status: "Green" },
      { name: "Backbone Segments", type: "Loss", signal: "0.03%", status: "Green" },
      { name: "Edge Gateways", type: "Capacity", signal: "3 alerts", status: "Watch" },
      { name: "Route Failover", type: "Resilience", signal: "Verified", status: "Ready" },
    ],
    priorities: [
      { title: "Latency protection", description: "Identify route, region, or service patterns that threaten customer-facing performance.", ownerSignal: "Network Ops" },
      { title: "Access reliability", description: "Keep authentication, gateway, and edge connectivity signals visible together.", ownerSignal: "Platform Ops" },
      { title: "Failover confidence", description: "Verify route alternatives before degraded paths become outages.", ownerSignal: "SRE" },
    ],
    risks: ["Regional route instability", "Edge gateway saturation", "Failover drift"],
    actions: ["Inspect route map", "Tune edge capacity", "Run failover confidence check"],
    actionDetails: [
      { label: "Inspect route map", detail: "Review critical path routing, loss, and latency anomalies by region.", owner: "Network Ops", impact: "Protects performance", status: "Open" },
      { label: "Tune edge capacity", detail: "Shift or expand edge capacity where alert density is rising.", owner: "Platform Ops", impact: "Reduces saturation", status: "Active" },
      { label: "Run failover confidence check", detail: "Verify route alternatives and recovery logic before the next maintenance window.", owner: "SRE", impact: "Improves resilience", status: "Ready" },
    ],
  },
  {
    slug: "engineering",
    label: "Engineering",
    shortLabel: "Engineering",
    commandTitle: "Engineering Delivery Command",
    mission: "Manage delivery velocity, build health, deployment readiness, defect flow, and technical blockers across engineering teams.",
    commandSignal: "Delivery confidence and system quality",
    route: "/teams/engineering",
    metrics: [
      { label: "Delivery Confidence", value: "88%", detail: "Composite view of scope clarity, dependency health, and delivery progress." },
      { label: "Build Health", value: "Green", detail: "Status across current test, build, and deployment verification pipelines." },
      { label: "Open Defects", value: "27", detail: "Known product or platform issues waiting for triage, fix, or validation." },
      { label: "Deployment Ready", value: "91%", detail: "Release readiness based on testing, rollback, observability, and approval gates." },
    ],
    charts: {
      trendTitle: "Delivery Readiness Track",
      trendDescription: "Delivery confidence compared with deployment readiness across engineering cycles.",
      primaryLabel: "Delivery Confidence (%)",
      secondaryLabel: "Deployment Ready (%)",
      mixTitle: "Engineering Focus Mix",
      mixDescription: "Engineering effort across delivery, defects, quality gates, and dependencies.",
      trend: [
        { period: "Cycle 01", primary: 80, secondary: 84 },
        { period: "Cycle 02", primary: 82, secondary: 86 },
        { period: "Cycle 03", primary: 84, secondary: 87 },
        { period: "Cycle 04", primary: 86, secondary: 89 },
        { period: "Cycle 05", primary: 87, secondary: 90 },
        { period: "Cycle 06", primary: 88, secondary: 91 },
      ],
      distribution: [
        { name: "Delivery", value: 30 },
        { name: "Defects", value: 25 },
        { name: "Quality Gates", value: 23 },
        { name: "Dependencies", value: 22 },
      ],
    },
    signals: [
      { label: "Open Defects", value: "27", target: "< 20", detail: "Defect queue remains the most visible engineering pressure.", tone: "amber" },
      { label: "Deployment Gate", value: "91%", target: "90%", detail: "Release posture is above target with rollback and test evidence attached.", tone: "emerald" },
      { label: "Dependency Clarity", value: "88%", target: "92%", detail: "Several cross-team dependencies need owner confirmation.", tone: "cyan" },
    ],
    dataRows: [
      { name: "Release Board", type: "Delivery", signal: "91% ready", status: "Green" },
      { name: "Defect Queue", type: "Quality", signal: "27 open", status: "Watch" },
      { name: "Build Pipeline", type: "CI", signal: "Green", status: "Ready" },
      { name: "Dependency Map", type: "Program", signal: "5 blockers", status: "Active" },
    ],
    priorities: [
      { title: "Release readiness", description: "Confirm deployment plans, rollback posture, and owner alignment before launch windows.", ownerSignal: "Engineering Managers" },
      { title: "Defect intelligence", description: "Rank defects by customer impact, operational risk, and delivery dependency.", ownerSignal: "QA + Eng" },
      { title: "Dependency clearing", description: "Expose cross-team blockers early so delivery does not stall late in the cycle.", ownerSignal: "Program Leads" },
    ],
    risks: ["Unresolved dependency chains", "Regression escapes", "Scope churn"],
    actions: ["Open release board", "Prioritize defect queue", "Escalate blocked dependencies"],
    actionDetails: [
      { label: "Open release board", detail: "Inspect deployment readiness, rollback evidence, and launch owner alignment.", owner: "Engineering Managers", impact: "Protects launch quality", status: "Open" },
      { label: "Prioritize defect queue", detail: "Rank open defects by customer impact, severity, and release dependency.", owner: "QA + Engineering", impact: "Reduces escape risk", status: "Active" },
      { label: "Escalate blocked dependencies", detail: "Move unresolved cross-team dependencies into a leadership clearing lane.", owner: "Program Leads", impact: "Protects schedule", status: "Queued" },
    ],
  },
  {
    slug: "data-ai-ml-ops",
    label: "Data & AI / ML Operations",
    shortLabel: "Data & AI",
    commandTitle: "Data & AI Operations",
    mission: "Control data quality, model lifecycle, drift detection, feature pipelines, and explainability gates for governed intelligence.",
    commandSignal: "Model reliability and data trust",
    route: "/teams/data-ai-ml-ops",
    metrics: [
      { label: "Model Accuracy", value: "94%", detail: "Current validation confidence across monitored model families." },
      { label: "Drift Alerts", value: "5", detail: "Active model or data distribution shifts requiring review." },
      { label: "Feature Freshness", value: "99.1%", detail: "Feature pipeline freshness against expected update windows." },
      { label: "Governance Gates", value: "32", detail: "Active policy, explainability, and promotion controls in force." },
    ],
    charts: {
      trendTitle: "Model Trust Trajectory",
      trendDescription: "Model validation accuracy compared with active drift alerts across monitoring windows.",
      primaryLabel: "Model Accuracy (%)",
      secondaryLabel: "Drift Alerts",
      mixTitle: "AI Operations Mix",
      mixDescription: "Operational attention across data quality, model lifecycle, drift, and explainability.",
      trend: [
        { period: "Run 01", primary: 90, secondary: 9 },
        { period: "Run 02", primary: 91, secondary: 8 },
        { period: "Run 03", primary: 92, secondary: 7 },
        { period: "Run 04", primary: 93, secondary: 6 },
        { period: "Run 05", primary: 94, secondary: 5 },
        { period: "Run 06", primary: 94, secondary: 5 },
      ],
      distribution: [
        { name: "Data Quality", value: 29 },
        { name: "Model Lifecycle", value: 27 },
        { name: "Drift", value: 22 },
        { name: "Explainability", value: 22 },
      ],
    },
    signals: [
      { label: "Feature Freshness", value: "99.1%", target: "99%", detail: "Feature pipelines are meeting freshness windows for governed model paths.", tone: "emerald" },
      { label: "Drift Queue", value: "5", target: "< 3", detail: "Active drift alerts need review before promotion gates advance.", tone: "amber" },
      { label: "Explainability", value: "32 gates", target: "Active", detail: "Decision trace and policy gates remain active across monitored models.", tone: "cyan" },
    ],
    dataRows: [
      { name: "Feature Pipelines", type: "Data", signal: "99.1% fresh", status: "Green" },
      { name: "Model Registry", type: "Lifecycle", signal: "94% accuracy", status: "Controlled" },
      { name: "Drift Monitor", type: "Risk", signal: "5 alerts", status: "Watch" },
      { name: "Explainability Gate", type: "Governance", signal: "32 active", status: "Active" },
    ],
    priorities: [
      { title: "Data quality enforcement", description: "Keep schema, freshness, lineage, and anomaly gates active before model decisions consume bad signals.", ownerSignal: "Data Platform" },
      { title: "Model lifecycle control", description: "Monitor training, validation, promotion, rollback, and retraining readiness together.", ownerSignal: "ML Ops" },
      { title: "Explainability evidence", description: "Prepare clear decision traces for leadership, compliance, and customer confidence.", ownerSignal: "AI Governance" },
    ],
    risks: ["Silent data drift", "Weak explainability evidence", "Delayed retraining"],
    actions: ["Review drift queue", "Validate feature pipelines", "Open model promotion gate"],
    actionDetails: [
      { label: "Review drift queue", detail: "Inspect all active model and data distribution shifts with owner and severity.", owner: "ML Ops", impact: "Protects model trust", status: "Active" },
      { label: "Validate feature pipelines", detail: "Confirm freshness, lineage, schema stability, and anomaly gates before decisions consume data.", owner: "Data Platform", impact: "Improves reliability", status: "Ready" },
      { label: "Open model promotion gate", detail: "Review explainability, validation, rollback, and policy evidence before model promotion.", owner: "AI Governance", impact: "Controls autonomy", status: "Decision" },
    ],
  },
  {
    slug: "product-growth",
    label: "Product & Growth",
    shortLabel: "Product",
    commandTitle: "Product Growth Command",
    mission: "Connect adoption, experimentation, roadmap value, customer signals, and growth opportunities in one product operating lens.",
    commandSignal: "Adoption and roadmap value creation",
    route: "/teams/product-growth",
    metrics: [
      { label: "Adoption Lift", value: "+21%", detail: "Improvement in targeted usage signals for active product capabilities." },
      { label: "Experiment Win Rate", value: "38%", detail: "Share of active tests producing validated uplift or actionable learning." },
      { label: "Feature Demand", value: "High", detail: "Customer and revenue pull for prioritized capabilities." },
      { label: "Activation Gap", value: "14%", detail: "Users or accounts reaching value later than target activation window." },
    ],
    charts: {
      trendTitle: "Adoption and Experiment Signal",
      trendDescription: "Targeted adoption lift compared with experiment win rate across product cycles.",
      primaryLabel: "Adoption Lift (%)",
      secondaryLabel: "Experiment Win Rate (%)",
      mixTitle: "Product Growth Mix",
      mixDescription: "Growth focus across adoption, experimentation, activation, and roadmap proof.",
      trend: [
        { period: "Cohort 01", primary: 11, secondary: 27 },
        { period: "Cohort 02", primary: 13, secondary: 30 },
        { period: "Cohort 03", primary: 15, secondary: 32 },
        { period: "Cohort 04", primary: 18, secondary: 35 },
        { period: "Cohort 05", primary: 20, secondary: 37 },
        { period: "Cohort 06", primary: 21, secondary: 38 },
      ],
      distribution: [
        { name: "Adoption", value: 31 },
        { name: "Experiments", value: 24 },
        { name: "Activation", value: 22 },
        { name: "Roadmap Proof", value: 23 },
      ],
    },
    signals: [
      { label: "Adoption Lift", value: "+21%", target: "+25%", detail: "Targeted usage is improving but still below the next growth threshold.", tone: "cyan" },
      { label: "Experiment Win", value: "38%", target: "40%", detail: "Experiment quality is near target with two candidates ready to scale.", tone: "blue" },
      { label: "Activation Gap", value: "14%", target: "< 10%", detail: "A measurable user segment is reaching value later than target.", tone: "amber" },
    ],
    dataRows: [
      { name: "Adoption Map", type: "Usage", signal: "+21%", status: "Active" },
      { name: "Experiment Board", type: "Growth", signal: "38% win", status: "Watch" },
      { name: "Activation Funnel", type: "Product", signal: "14% gap", status: "Watch" },
      { name: "Roadmap Value Ledger", type: "Strategy", signal: "High demand", status: "Green" },
    ],
    priorities: [
      { title: "Roadmap value proof", description: "Prioritize features with clear adoption, revenue, support, or retention value signals.", ownerSignal: "Product Leads" },
      { title: "Experiment discipline", description: "Track which tests should scale, stop, or convert into roadmap commitments.", ownerSignal: "Growth" },
      { title: "Activation improvement", description: "Find friction points that delay users from reaching meaningful outcomes.", ownerSignal: "Product Ops" },
    ],
    risks: ["Low-signal roadmap work", "Experiment sprawl", "Activation friction"],
    actions: ["Open adoption map", "Rank roadmap opportunities", "Review experiment outcomes"],
    actionDetails: [
      { label: "Open adoption map", detail: "Inspect high-value product areas where adoption is rising or lagging target.", owner: "Product Ops", impact: "Improves prioritization", status: "Open" },
      { label: "Rank roadmap opportunities", detail: "Score roadmap items by usage pull, revenue signal, support reduction, and delivery confidence.", owner: "Product Leads", impact: "Focuses roadmap value", status: "Ready" },
      { label: "Review experiment outcomes", detail: "Decide which tests should scale, stop, or become roadmap commitments.", owner: "Growth", impact: "Raises learning quality", status: "Decision" },
    ],
  },
  {
    slug: "security-compliance",
    label: "Security & Compliance",
    shortLabel: "Security",
    commandTitle: "Security & Compliance Command",
    mission: "Centralize risk posture, policy adherence, access review, audit readiness, and response priorities for governed operations.",
    commandSignal: "Risk reduction and audit readiness",
    route: "/teams/security-compliance",
    metrics: [
      { label: "Risk Index", value: "Low", detail: "Composite risk posture across monitored platform and governance controls." },
      { label: "Policy Exceptions", value: "7", detail: "Open exceptions requiring owner, expiration, or remediation plan." },
      { label: "Audit Readiness", value: "93%", detail: "Evidence completeness for priority compliance and governance controls." },
      { label: "Access Reviews", value: "12", detail: "Pending access or privilege reviews needing approval." },
    ],
    charts: {
      trendTitle: "Risk and Audit Readiness",
      trendDescription: "Audit readiness compared with open policy exceptions across review windows.",
      primaryLabel: "Audit Readiness (%)",
      secondaryLabel: "Policy Exceptions",
      mixTitle: "Security Work Mix",
      mixDescription: "Governance work distribution across exceptions, access, audit evidence, and response readiness.",
      trend: [
        { period: "Rev 01", primary: 84, secondary: 13 },
        { period: "Rev 02", primary: 86, secondary: 12 },
        { period: "Rev 03", primary: 88, secondary: 10 },
        { period: "Rev 04", primary: 90, secondary: 9 },
        { period: "Rev 05", primary: 92, secondary: 8 },
        { period: "Rev 06", primary: 93, secondary: 7 },
      ],
      distribution: [
        { name: "Exceptions", value: 24 },
        { name: "Access", value: 29 },
        { name: "Audit Evidence", value: 27 },
        { name: "Response", value: 20 },
      ],
    },
    signals: [
      { label: "Audit Evidence", value: "93%", target: "95%", detail: "Evidence completeness is close to target for priority controls.", tone: "cyan" },
      { label: "Exceptions", value: "7", target: "< 5", detail: "Two exceptions need expiration cleanup or compensating-control updates.", tone: "amber" },
      { label: "Risk Index", value: "Low", target: "Low", detail: "Composite posture remains low risk across monitored governance controls.", tone: "emerald" },
    ],
    dataRows: [
      { name: "Policy Exception Register", type: "GRC", signal: "7 open", status: "Watch" },
      { name: "Access Review Queue", type: "Identity", signal: "12 pending", status: "Active" },
      { name: "Audit Evidence Vault", type: "Compliance", signal: "93%", status: "Ready" },
      { name: "Response Readiness", type: "Security", signal: "Low risk", status: "Green" },
    ],
    priorities: [
      { title: "Exception control", description: "Ensure every exception has an owner, reason, expiration date, and compensating control.", ownerSignal: "GRC" },
      { title: "Access governance", description: "Watch privilege changes, stale access, and high-risk approvals in one place.", ownerSignal: "Security Ops" },
      { title: "Audit evidence", description: "Keep control evidence ready before external review windows create urgency.", ownerSignal: "Compliance" },
    ],
    risks: ["Expired exceptions", "Privileged-access drift", "Evidence gaps"],
    actions: ["Review exceptions", "Launch access review", "Export audit evidence"],
    actionDetails: [
      { label: "Review exceptions", detail: "Inspect open policy exceptions for owner, expiration date, and compensating control coverage.", owner: "GRC", impact: "Reduces governance risk", status: "Open" },
      { label: "Launch access review", detail: "Start a focused review of stale privileges and high-risk approvals.", owner: "Security Ops", impact: "Controls access drift", status: "Ready" },
      { label: "Export audit evidence", detail: "Package current control evidence for leadership or external audit review.", owner: "Compliance", impact: "Improves readiness", status: "Ready" },
    ],
  },
];

export const defaultTeamDashboard = teamDashboards[0];

export function getTeamDashboard(slug: string | undefined) {
  return teamDashboards.find((team) => team.slug === slug) ?? defaultTeamDashboard;
}
