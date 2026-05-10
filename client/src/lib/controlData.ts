// Design Philosophy: Swiss aerospace mission-control data model supporting graphite command surfaces, cyan telemetry accents, and executive-grade operational clarity.
export type ControlSlug = "data-intake" | "quality-gates" | "feature-factory" | "model-training" | "mlops-monitor" | "roi-dashboard";

export type ControlRecord = {
  id: string;
  slug: ControlSlug;
  label: string;
  status: string;
  value: string;
  unit: string;
  signal: number;
  icon: "DatabaseZap" | "ShieldCheck" | "Layers3" | "BrainCircuit" | "Radar" | "TrendingUp";
  description: string;
  executiveSummary: string;
  objective: string;
  owner: string;
  cadence: string;
  health: string;
  telemetry: Array<{ label: string; value: string; delta: string; tone: "cyan" | "emerald" | "amber" | "blue" }>;
  sources: Array<{ name: string; type: string; health: string; volume: string; latency: string }>;
  workflow: Array<{ phase: string; detail: string; status: string }>;
  risks: Array<{ risk: string; severity: string; mitigation: string }>;
  actions: Array<{ action: string; owner: string; due: string; impact: string }>;
  automation: Array<{ rule: string; trigger: string; response: string }>;
  kpis: Array<{ label: string; current: string; target: string }>;
};

export const controls: ControlRecord[] = [
  {
    id: "01",
    slug: "data-intake",
    label: "Data Intake",
    status: "Online",
    value: "2.4M",
    unit: "events/hr",
    signal: 92,
    icon: "DatabaseZap",
    description: "Streams, batch imports, API feeds, and enterprise source connectors.",
    executiveSummary: "Data Intake is the enterprise entry point that turns distributed operational systems into governed, observable, and usable signal streams. The page is tuned for executives who need to know whether critical feeds are arriving on time, whether source systems are healthy, and where ingestion capacity should be expanded next.",
    objective: "Maintain trusted, low-latency data movement from enterprise systems into the intelligence layer without losing lineage, ownership, or operational context.",
    owner: "Platform Data Engineering",
    cadence: "Real-time monitoring with hourly executive health rollups",
    health: "Green",
    telemetry: [
      { label: "Throughput", value: "2.4M/hr", delta: "+11.8%", tone: "cyan" },
      { label: "Connector Health", value: "97.6%", delta: "+2.1%", tone: "emerald" },
      { label: "Median Latency", value: "42 ms", delta: "-8 ms", tone: "blue" },
      { label: "Backlog", value: "18.2K", delta: "-6.4K", tone: "amber" },
    ],
    sources: [
      { name: "ERP Financial Ledger", type: "Batch CDC", health: "99.2%", volume: "420K rows", latency: "7 min" },
      { name: "CRM Opportunity Stream", type: "Event API", health: "98.7%", volume: "188K events", latency: "38 ms" },
      { name: "Product Usage Telemetry", type: "Kafka Topic", health: "96.8%", volume: "1.3M events", latency: "51 ms" },
      { name: "Support Ticketing", type: "REST Pull", health: "94.5%", volume: "41K records", latency: "11 min" },
    ],
    workflow: [
      { phase: "Source Registration", detail: "Capture owner, domain, sensitivity, refresh contract, and downstream consumers.", status: "Complete" },
      { phase: "Connector Activation", detail: "Authenticate source systems, apply throttling policies, and initialize lineage capture.", status: "Active" },
      { phase: "Landing Zone", detail: "Persist raw immutable events with metadata, timestamps, tenant boundaries, and replay keys.", status: "Active" },
      { phase: "Operational Handoff", detail: "Route qualified data to quality gates and alert owners when source contracts degrade.", status: "Active" },
    ],
    risks: [
      { risk: "Source schema drift", severity: "Medium", mitigation: "Contract detection pauses affected fields and notifies domain owners before training data is polluted." },
      { risk: "Vendor API throttling", severity: "Medium", mitigation: "Adaptive queueing and scheduled bulk windows protect high-priority feeds." },
      { risk: "Unknown ownership", severity: "Low", mitigation: "Registration blocks production use until a named business owner is assigned." },
    ],
    actions: [
      { action: "Upgrade support ticket connector to event-based feed", owner: "Data Platform", due: "14 days", impact: "Cuts service-signal latency from minutes to seconds." },
      { action: "Add ingestion SLA by data domain", owner: "Data Governance", due: "21 days", impact: "Improves executive visibility into pipeline reliability." },
      { action: "Expand replay capacity for usage telemetry", owner: "Infrastructure", due: "30 days", impact: "Reduces recovery risk during peak event volume." },
    ],
    automation: [
      { rule: "Connector degradation", trigger: "Health below 95% for 10 minutes", response: "Open incident, reroute noncritical batches, and notify source owner." },
      { rule: "Backlog surge", trigger: "Queue exceeds 50K events", response: "Scale ingestion workers and defer low-priority transformations." },
      { rule: "New source onboarding", trigger: "Approved source contract", response: "Create lineage record, landing bucket, and monitoring panel." },
    ],
    kpis: [
      { label: "Ingestion SLA", current: "97.6%", target: "99.0%" },
      { label: "Source Coverage", current: "42 systems", target: "58 systems" },
      { label: "Replay Readiness", current: "86%", target: "95%" },
    ],
  },
  {
    id: "02",
    slug: "quality-gates",
    label: "Quality Gates",
    status: "Guarded",
    value: "99.1%",
    unit: "pass rate",
    signal: 88,
    icon: "ShieldCheck",
    description: "Schema validation, anomaly quarantine, lineage, and policy checks.",
    executiveSummary: "Quality Gates is the control tower for keeping untrusted data out of model training and business recommendations. It gives leaders a direct view of pass rates, quarantine pressure, validation rules, and the business domains that need remediation.",
    objective: "Protect model integrity by validating data completeness, freshness, schema conformance, policy eligibility, and anomaly behavior before downstream use.",
    owner: "Data Quality and Governance",
    cadence: "Continuous validation with daily exception review",
    health: "Green",
    telemetry: [
      { label: "Validation Pass", value: "99.1%", delta: "+0.7%", tone: "emerald" },
      { label: "Quarantined", value: "8.3K", delta: "-1.9K", tone: "amber" },
      { label: "Rule Coverage", value: "91%", delta: "+5%", tone: "cyan" },
      { label: "Lineage Match", value: "98.4%", delta: "+1.2%", tone: "blue" },
    ],
    sources: [
      { name: "Schema Gate", type: "Validation", health: "99.6%", volume: "2.1M checks", latency: "22 ms" },
      { name: "Freshness Gate", type: "Temporal", health: "97.9%", volume: "420K checks", latency: "18 ms" },
      { name: "Sensitivity Gate", type: "Policy", health: "100%", volume: "188K checks", latency: "31 ms" },
      { name: "Anomaly Gate", type: "Statistical", health: "94.8%", volume: "612K checks", latency: "64 ms" },
    ],
    workflow: [
      { phase: "Contract Validation", detail: "Confirm schema, required fields, reference ranges, and expected refresh cadence.", status: "Active" },
      { phase: "Policy Screening", detail: "Enforce sensitivity, tenant boundary, retention, and permitted-use controls.", status: "Active" },
      { phase: "Quarantine Routing", detail: "Separate suspect records with cause codes, ownership, and release criteria.", status: "Active" },
      { phase: "Certification", detail: "Promote validated data into canonical model and feature preparation workflows.", status: "Active" },
    ],
    risks: [
      { risk: "Silent data quality erosion", severity: "High", mitigation: "Trend-based anomaly gates compare current patterns against rolling baselines." },
      { risk: "Over-quarantine", severity: "Medium", mitigation: "Escalation rules distinguish critical blockers from tolerable warnings." },
      { risk: "Policy ambiguity", severity: "Medium", mitigation: "Each protected field is tied to owner-approved permitted-use metadata." },
    ],
    actions: [
      { action: "Add domain-specific anomaly thresholds", owner: "Governance", due: "10 days", impact: "Reduces false positives in high-volume telemetry." },
      { action: "Automate quarantine release playbooks", owner: "Quality Ops", due: "18 days", impact: "Shortens remediation cycle time for clean exceptions." },
      { action: "Publish executive quality scorecard", owner: "Analytics", due: "21 days", impact: "Makes data reliability visible to business leaders." },
    ],
    automation: [
      { rule: "Critical field failure", trigger: "Required field null rate above 2%", response: "Block downstream promotion and open source-owner task." },
      { rule: "Freshness breach", trigger: "Feed delay exceeds contract by 15 minutes", response: "Flag dashboard, notify owner, and preserve previous certified snapshot." },
      { rule: "Policy mismatch", trigger: "Unauthorized sensitive field detected", response: "Quarantine record and disable training use until reviewed." },
    ],
    kpis: [
      { label: "Certified Data Rate", current: "99.1%", target: "99.5%" },
      { label: "Quarantine Resolution", current: "17 hrs", target: "8 hrs" },
      { label: "Rule Coverage", current: "91%", target: "97%" },
    ],
  },
  {
    id: "03",
    slug: "feature-factory",
    label: "Feature Factory",
    status: "Building",
    value: "184",
    unit: "features",
    signal: 76,
    icon: "Layers3",
    description: "Canonical signals for scoring, recommendations, pilots, and dashboards.",
    executiveSummary: "Feature Factory transforms raw certified data into reusable business signals. It allows executives to see which signals are mature, which are reused across models, where freshness is at risk, and which feature groups are likely to create the highest decision value.",
    objective: "Create reusable, governed, explainable feature families that support scoring, recommendation, segmentation, forecasting, and ROI analysis.",
    owner: "Feature Platform Team",
    cadence: "Daily build cycle with real-time freshness alerts",
    health: "Amber",
    telemetry: [
      { label: "Active Features", value: "184", delta: "+23", tone: "cyan" },
      { label: "Reuse Rate", value: "61%", delta: "+8%", tone: "emerald" },
      { label: "Freshness SLA", value: "93.5%", delta: "-1.1%", tone: "amber" },
      { label: "Backlog", value: "37", delta: "+6", tone: "blue" },
    ],
    sources: [
      { name: "Financial Signals", type: "Feature Family", health: "97.4%", volume: "46 features", latency: "12 min" },
      { name: "Customer Signals", type: "Feature Family", health: "94.1%", volume: "52 features", latency: "9 min" },
      { name: "Operational Signals", type: "Feature Family", health: "91.8%", volume: "49 features", latency: "18 min" },
      { name: "Adoption Signals", type: "Feature Family", health: "95.7%", volume: "37 features", latency: "4 min" },
    ],
    workflow: [
      { phase: "Canonical Mapping", detail: "Map validated source fields into enterprise entities, time windows, and governed definitions.", status: "Active" },
      { phase: "Feature Computation", detail: "Build aggregates, ratios, trends, embeddings, and rule-based executive signals.", status: "Active" },
      { phase: "Feature Certification", detail: "Check freshness, stability, leakage risk, explainability, and reuse potential.", status: "Active" },
      { phase: "Serving", detail: "Publish online and offline feature views for models, dashboards, and decision services.", status: "Active" },
    ],
    risks: [
      { risk: "Feature leakage", severity: "High", mitigation: "Temporal cutoff rules and validation tests prevent future-state fields from entering training." },
      { risk: "Low reuse", severity: "Medium", mitigation: "Feature registry highlights duplicated logic and encourages shared definitions." },
      { risk: "Freshness inconsistency", severity: "Medium", mitigation: "Feature-level SLA alerts identify stale families before scoring runs." },
    ],
    actions: [
      { action: "Consolidate duplicate revenue-risk features", owner: "Feature Platform", due: "12 days", impact: "Improves consistency across revenue and churn models." },
      { action: "Add feature lineage view for executives", owner: "Product", due: "20 days", impact: "Connects business outcomes to source data and feature logic." },
      { action: "Prioritize adoption-signal backlog", owner: "Analytics", due: "15 days", impact: "Improves ROI dashboard and pilot selection accuracy." },
    ],
    automation: [
      { rule: "Feature freshness breach", trigger: "Feature family exceeds SLA by 20%", response: "Hold scoring job and notify feature owner." },
      { rule: "Reuse opportunity", trigger: "New feature overlaps existing definition above 80%", response: "Recommend registry reuse or merge review." },
      { rule: "Drift precursor", trigger: "Feature distribution shift exceeds threshold", response: "Flag MLOps monitor and attach affected models." },
    ],
    kpis: [
      { label: "Feature Reuse", current: "61%", target: "75%" },
      { label: "Freshness SLA", current: "93.5%", target: "98%" },
      { label: "Certified Features", current: "184", target: "240" },
    ],
  },
  {
    id: "04",
    slug: "model-training",
    label: "Model Training",
    status: "Active",
    value: "14",
    unit: "runs",
    signal: 81,
    icon: "BrainCircuit",
    description: "Repeatable training, validation, explainability, and calibration cycles.",
    executiveSummary: "Model Training manages the repeatable path from certified data and features to validated model candidates. It shows whether experiments are progressing, whether candidates meet accuracy and explainability standards, and what is ready for promotion into controlled production use.",
    objective: "Run transparent, repeatable, versioned training cycles that produce validated, explainable, and promotable intelligence assets.",
    owner: "Applied AI and Model Risk",
    cadence: "Weekly promotion review with continuous experiment tracking",
    health: "Green",
    telemetry: [
      { label: "Active Runs", value: "14", delta: "+4", tone: "cyan" },
      { label: "Best Lift", value: "18.6%", delta: "+3.2%", tone: "emerald" },
      { label: "Explainability", value: "92%", delta: "+6%", tone: "blue" },
      { label: "Promotion Ready", value: "3", delta: "+1", tone: "amber" },
    ],
    sources: [
      { name: "Revenue Prioritization", type: "Gradient Boosting", health: "96.2%", volume: "4 runs", latency: "42 min" },
      { name: "Churn Risk", type: "Classifier", health: "94.8%", volume: "3 runs", latency: "38 min" },
      { name: "Process Bottleneck", type: "Sequence Model", health: "91.7%", volume: "5 runs", latency: "67 min" },
      { name: "Executive Summary", type: "LLM Evaluation", health: "89.5%", volume: "2 runs", latency: "24 min" },
    ],
    workflow: [
      { phase: "Experiment Setup", detail: "Select certified datasets, feature snapshots, objective functions, and validation periods.", status: "Active" },
      { phase: "Training Execution", detail: "Run versioned candidates with reproducible parameters, lineage, and environment records.", status: "Active" },
      { phase: "Validation", detail: "Evaluate accuracy, calibration, fairness, stability, explainability, and business utility.", status: "Active" },
      { phase: "Promotion Review", detail: "Prepare model card, approval evidence, rollback plan, and deployment recommendation.", status: "Pending" },
    ],
    risks: [
      { risk: "Overfit candidate", severity: "Medium", mitigation: "Holdout windows, backtesting, and stability checks prevent premature promotion." },
      { risk: "Weak explainability", severity: "Medium", mitigation: "Promotion gate requires interpretable drivers and executive-readable model card." },
      { risk: "Validation mismatch", severity: "High", mitigation: "Business KPI tests are compared with statistical metrics before approval." },
    ],
    actions: [
      { action: "Promote revenue prioritization candidate to MLOps review", owner: "Model Risk", due: "7 days", impact: "Advances highest-value model into controlled release." },
      { action: "Expand backtest window for process bottleneck model", owner: "Applied AI", due: "12 days", impact: "Improves stability confidence before pilot." },
      { action: "Standardize LLM evaluation rubric", owner: "AI Governance", due: "18 days", impact: "Creates repeatable approval evidence for executive summaries." },
    ],
    automation: [
      { rule: "Promotion threshold met", trigger: "Candidate passes accuracy, calibration, and explainability gates", response: "Generate model card and open approval workflow." },
      { rule: "Overfit warning", trigger: "Train-validation gap exceeds policy threshold", response: "Flag candidate and require feature or parameter review." },
      { rule: "Experiment completion", trigger: "Training run finishes", response: "Update leaderboard, store artifacts, and publish validation summary." },
    ],
    kpis: [
      { label: "Promotion-Ready Models", current: "3", target: "6" },
      { label: "Explainability Score", current: "92%", target: "95%" },
      { label: "Training Cycle Time", current: "4.2 days", target: "2.5 days" },
    ],
  },
  {
    id: "05",
    slug: "mlops-monitor",
    label: "MLOps Monitor",
    status: "Stable",
    value: "0.03",
    unit: "drift",
    signal: 94,
    icon: "Radar",
    description: "Registry, promotion gates, rollback readiness, drift, and retraining triggers.",
    executiveSummary: "MLOps Monitor keeps intelligence production-ready after models leave experimentation. It summarizes deployment health, drift, rollback readiness, registry discipline, and the triggers that determine whether the platform should retrain, alert, or pause a model.",
    objective: "Operate production intelligence with monitored reliability, disciplined versioning, clear promotion gates, and fast rollback readiness.",
    owner: "MLOps and Reliability Engineering",
    cadence: "Continuous production monitoring with weekly model operations review",
    health: "Green",
    telemetry: [
      { label: "Population Drift", value: "0.03", delta: "-0.01", tone: "emerald" },
      { label: "Model Uptime", value: "99.94%", delta: "+0.4%", tone: "cyan" },
      { label: "Rollback Ready", value: "100%", delta: "0%", tone: "blue" },
      { label: "Open Alerts", value: "2", delta: "-5", tone: "amber" },
    ],
    sources: [
      { name: "Model Registry", type: "Version Store", health: "100%", volume: "27 artifacts", latency: "12 ms" },
      { name: "Prediction Service", type: "Runtime", health: "99.94%", volume: "8.8M calls", latency: "31 ms" },
      { name: "Drift Detector", type: "Monitor", health: "97.2%", volume: "184 features", latency: "5 min" },
      { name: "Incident Queue", type: "Ops Workflow", health: "96.5%", volume: "2 alerts", latency: "2 min" },
    ],
    workflow: [
      { phase: "Registry Control", detail: "Track model version, training data, feature snapshot, validation evidence, owner, and approval state.", status: "Active" },
      { phase: "Runtime Monitoring", detail: "Observe latency, error rate, drift, confidence, request volume, and data eligibility.", status: "Active" },
      { phase: "Trigger Management", detail: "Activate retraining, rollback, or manual review when thresholds are breached.", status: "Active" },
      { phase: "Operational Review", detail: "Summarize incidents, model changes, and production readiness for executive oversight.", status: "Active" },
    ],
    risks: [
      { risk: "Undetected drift", severity: "High", mitigation: "Feature and prediction monitors run against rolling production baselines." },
      { risk: "Slow rollback", severity: "High", mitigation: "Every promoted model must maintain a tested previous-version fallback." },
      { risk: "Registry inconsistency", severity: "Medium", mitigation: "Deployment blocks if model card, lineage, or approval status is incomplete." },
    ],
    actions: [
      { action: "Add executive drift narrative to weekly ops review", owner: "MLOps", due: "9 days", impact: "Improves leadership understanding of production model risk." },
      { action: "Automate canary promotion checklist", owner: "Reliability", due: "16 days", impact: "Reduces manual release friction and deployment risk." },
      { action: "Expand incident taxonomy", owner: "Model Risk", due: "21 days", impact: "Improves trend analysis and root-cause reporting." },
    ],
    automation: [
      { rule: "Drift threshold", trigger: "Population drift above 0.08 for 2 hours", response: "Open review, reduce model confidence, and schedule retraining candidate." },
      { rule: "Latency breach", trigger: "P95 latency above 120 ms", response: "Scale serving layer and notify reliability owner." },
      { rule: "Deployment approval", trigger: "Approved model card and validation package", response: "Start canary rollout and register rollback version." },
    ],
    kpis: [
      { label: "Model Uptime", current: "99.94%", target: "99.9%" },
      { label: "Rollback Coverage", current: "100%", target: "100%" },
      { label: "Mean Alert Resolution", current: "3.1 hrs", target: "2 hrs" },
    ],
  },
  {
    id: "06",
    slug: "roi-dashboard",
    label: "ROI Dashboard",
    status: "Priority",
    value: "$8.7M",
    unit: "pipeline",
    signal: 86,
    icon: "TrendingUp",
    description: "Executive impact view across savings, pilots, adoption, and revenue motion.",
    executiveSummary: "ROI Dashboard connects the intelligence platform to money-making outcomes. It shows the estimated value pipeline, pilot readiness, adoption, savings, revenue opportunities, and the decisions executives can take to convert technical progress into measurable business impact.",
    objective: "Translate operational intelligence into clear financial outcomes, prioritized pilots, adoption measures, and executive action paths.",
    owner: "Executive Value Office",
    cadence: "Weekly executive review with monthly realized-value validation",
    health: "Green",
    telemetry: [
      { label: "Value Pipeline", value: "$8.7M", delta: "+$1.2M", tone: "emerald" },
      { label: "Active Pilots", value: "6", delta: "+2", tone: "cyan" },
      { label: "Adoption", value: "72%", delta: "+9%", tone: "blue" },
      { label: "Payback Window", value: "5.4 mo", delta: "-1.1 mo", tone: "amber" },
    ],
    sources: [
      { name: "Revenue Acceleration", type: "Value Track", health: "94.6%", volume: "$3.8M", latency: "Weekly" },
      { name: "Cost Avoidance", type: "Value Track", health: "96.1%", volume: "$2.6M", latency: "Weekly" },
      { name: "Productivity Gain", type: "Value Track", health: "92.8%", volume: "$1.7M", latency: "Biweekly" },
      { name: "Risk Reduction", type: "Value Track", health: "89.4%", volume: "$0.6M", latency: "Monthly" },
    ],
    workflow: [
      { phase: "Opportunity Ranking", detail: "Score use cases by value, feasibility, readiness, risk, and executive sponsorship.", status: "Active" },
      { phase: "Pilot Activation", detail: "Convert recommended actions into controlled pilots with baseline, owner, and success criteria.", status: "Active" },
      { phase: "Impact Measurement", detail: "Compare realized results against baselines, forecasts, and adoption evidence.", status: "Active" },
      { phase: "Scale Decision", detail: "Recommend expand, revise, pause, or retire decisions for each initiative.", status: "Active" },
    ],
    risks: [
      { risk: "Value not realized", severity: "High", mitigation: "Each pilot requires baseline, owner, adoption target, and realized-value validation." },
      { risk: "Low adoption", severity: "Medium", mitigation: "Dashboard links value tracking with user adoption, training, and executive sponsorship." },
      { risk: "Overstated pipeline", severity: "Medium", mitigation: "Forecasts are separated from realized savings and validated by finance owners." },
    ],
    actions: [
      { action: "Approve top two revenue acceleration pilots", owner: "Executive Sponsor", due: "7 days", impact: "Moves $3.8M opportunity track into execution." },
      { action: "Attach finance validation owner to each value track", owner: "Value Office", due: "14 days", impact: "Improves credibility of realized ROI reporting." },
      { action: "Create adoption intervention plan for low-usage teams", owner: "Customer Success", due: "20 days", impact: "Raises likelihood that model recommendations become operating behavior." },
    ],
    automation: [
      { rule: "Pilot ready", trigger: "Value score above 80 and data readiness above 90%", response: "Create pilot charter and route for sponsor approval." },
      { rule: "Adoption risk", trigger: "User adoption below 60% for two reporting periods", response: "Open intervention plan and notify executive owner." },
      { rule: "Value validation", trigger: "Pilot completes measurement window", response: "Request finance validation and update realized-value ledger." },
    ],
    kpis: [
      { label: "Value Pipeline", current: "$8.7M", target: "$12M" },
      { label: "Realized Value", current: "$1.9M", target: "$4M" },
      { label: "Pilot Conversion", current: "46%", target: "65%" },
    ],
  },
];

export const getControlBySlug = (slug?: string) => controls.find((control) => control.slug === slug);
