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

export type TeamDashboard = {
  slug: string;
  label: string;
  shortLabel: string;
  commandTitle: string;
  mission: string;
  commandSignal: string;
  route: string;
  metrics: TeamMetric[];
  priorities: TeamPriority[];
  risks: string[];
  actions: string[];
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
    priorities: [
      { title: "Value attribution", description: "Tie every control improvement to a measurable financial outcome before scaling spend.", ownerSignal: "CFO + CTO" },
      { title: "Scenario modeling", description: "Compare conservative, expected, and aggressive adoption paths for the next investment gate.", ownerSignal: "Finance Ops" },
      { title: "Unit economics", description: "Watch infrastructure cost per decision, per workflow, and per customer-impacting event.", ownerSignal: "FP&A" },
    ],
    risks: ["Unverified savings assumptions", "Delayed pilot conversion", "Cloud cost creep"],
    actions: ["Review ROI evidence pack", "Approve next funding gate", "Flag margin-risk workflows"],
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
    priorities: [
      { title: "Architecture governance", description: "Keep platform decisions aligned to scale, security, extensibility, and cost boundaries.", ownerSignal: "Architecture Council" },
      { title: "AI operating model", description: "Define where automation can act independently and where human approval remains mandatory.", ownerSignal: "AI Governance" },
      { title: "Delivery acceleration", description: "Remove cross-team blockers that delay high-value platform outcomes.", ownerSignal: "Engineering Leads" },
    ],
    risks: ["Model governance gaps", "Reliability regressions", "Cross-team dependency drag"],
    actions: ["Open architecture review", "Approve autonomy boundary", "Escalate roadmap blockers"],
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
    priorities: [
      { title: "Incident discipline", description: "Keep ownership, severity, and recovery actions visible before customer impact expands.", ownerSignal: "Ops Lead" },
      { title: "Process throughput", description: "Reduce manual queue friction by isolating approval bottlenecks and repeated exceptions.", ownerSignal: "Operations" },
      { title: "Control synchronization", description: "Ensure teams act from the same source of truth during live operational shifts.", ownerSignal: "Command Desk" },
    ],
    risks: ["Unowned alerts", "Manual queue buildup", "Escalation fatigue"],
    actions: ["Assign queue owners", "Run incident posture scan", "Clear top approval bottlenecks"],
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
    priorities: [
      { title: "Risked-pipeline review", description: "Focus leadership attention on deals where technical proof or ROI evidence can unlock movement.", ownerSignal: "Sales Leadership" },
      { title: "Proof-point packaging", description: "Convert operational wins into customer-facing evidence for active opportunities.", ownerSignal: "Revenue Enablement" },
      { title: "Executive alignment", description: "Coordinate sponsor conversations around value, implementation confidence, and timing.", ownerSignal: "Account Teams" },
    ],
    risks: ["Stalled proof of value", "Weak economic buyer alignment", "Security review delays"],
    actions: ["Open deal-risk board", "Generate ROI proof pack", "Schedule executive follow-ups"],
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
    priorities: [
      { title: "Escalation visibility", description: "Make urgent customer issues visible with owner, severity, and next action attached.", ownerSignal: "Support Ops" },
      { title: "Root-cause loops", description: "Feed recurring support themes into engineering and product prioritization.", ownerSignal: "Customer Success" },
      { title: "Retention protection", description: "Detect accounts where support friction threatens expansion or renewal confidence.", ownerSignal: "Success Leadership" },
    ],
    risks: ["Repeated defect themes", "Slow executive response", "Renewal-friction accounts"],
    actions: ["Prioritize escalations", "Open support trend review", "Notify account owners"],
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
    priorities: [
      { title: "Capacity planning", description: "Forecast compute, storage, and power needs before growth creates urgent constraints.", ownerSignal: "Infrastructure" },
      { title: "Facility health", description: "Track environmental conditions, power stability, and service-impacting anomalies.", ownerSignal: "Facilities" },
      { title: "Recovery assurance", description: "Keep backup verification, failover tests, and recovery objectives visible.", ownerSignal: "Reliability" },
    ],
    risks: ["Capacity saturation", "Cooling variance", "Backup verification gaps"],
    actions: ["Review capacity forecast", "Open facility health panel", "Validate failover readiness"],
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
    priorities: [
      { title: "Latency protection", description: "Identify route, region, or service patterns that threaten customer-facing performance.", ownerSignal: "Network Ops" },
      { title: "Access reliability", description: "Keep authentication, gateway, and edge connectivity signals visible together.", ownerSignal: "Platform Ops" },
      { title: "Failover confidence", description: "Verify route alternatives before degraded paths become outages.", ownerSignal: "SRE" },
    ],
    risks: ["Regional route instability", "Edge gateway saturation", "Failover drift"],
    actions: ["Inspect route map", "Tune edge capacity", "Run failover confidence check"],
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
    priorities: [
      { title: "Release readiness", description: "Confirm deployment plans, rollback posture, and owner alignment before launch windows.", ownerSignal: "Engineering Managers" },
      { title: "Defect intelligence", description: "Rank defects by customer impact, operational risk, and delivery dependency.", ownerSignal: "QA + Eng" },
      { title: "Dependency clearing", description: "Expose cross-team blockers early so delivery does not stall late in the cycle.", ownerSignal: "Program Leads" },
    ],
    risks: ["Unresolved dependency chains", "Regression escapes", "Scope churn"],
    actions: ["Open release board", "Prioritize defect queue", "Escalate blocked dependencies"],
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
    priorities: [
      { title: "Data quality enforcement", description: "Keep schema, freshness, lineage, and anomaly gates active before model decisions consume bad signals.", ownerSignal: "Data Platform" },
      { title: "Model lifecycle control", description: "Monitor training, validation, promotion, rollback, and retraining readiness together.", ownerSignal: "ML Ops" },
      { title: "Explainability evidence", description: "Prepare clear decision traces for leadership, compliance, and customer confidence.", ownerSignal: "AI Governance" },
    ],
    risks: ["Silent data drift", "Weak explainability evidence", "Delayed retraining"],
    actions: ["Review drift queue", "Validate feature pipelines", "Open model promotion gate"],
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
    priorities: [
      { title: "Roadmap value proof", description: "Prioritize features with clear adoption, revenue, support, or retention value signals.", ownerSignal: "Product Leads" },
      { title: "Experiment discipline", description: "Track which tests should scale, stop, or convert into roadmap commitments.", ownerSignal: "Growth" },
      { title: "Activation improvement", description: "Find friction points that delay users from reaching meaningful outcomes.", ownerSignal: "Product Ops" },
    ],
    risks: ["Low-signal roadmap work", "Experiment sprawl", "Activation friction"],
    actions: ["Open adoption map", "Rank roadmap opportunities", "Review experiment outcomes"],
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
    priorities: [
      { title: "Exception control", description: "Ensure every exception has an owner, reason, expiration date, and compensating control.", ownerSignal: "GRC" },
      { title: "Access governance", description: "Watch privilege changes, stale access, and high-risk approvals in one place.", ownerSignal: "Security Ops" },
      { title: "Audit evidence", description: "Keep control evidence ready before external review windows create urgency.", ownerSignal: "Compliance" },
    ],
    risks: ["Expired exceptions", "Privileged-access drift", "Evidence gaps"],
    actions: ["Review exceptions", "Launch access review", "Export audit evidence"],
  },
];

export const defaultTeamDashboard = teamDashboards[0];

export function getTeamDashboard(slug: string | undefined) {
  return teamDashboards.find((team) => team.slug === slug) ?? defaultTeamDashboard;
}
