// Design Philosophy: Swiss aerospace mission-control network workbench with dense telemetry, cyan glass panels, and tool-first operational execution.
import { useMemo, useState } from "react";
import { Link, useParams } from "wouter";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  Cable,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Cpu,
  DatabaseZap,
  Gauge,
  Globe2,
  Layers3,
  MapPinned,
  Network,
  RadioTower,
  Route,
  Search,
  ServerCog,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { networkToolCatalog, getNetworkTool } from "@/lib/toolRoutes";

const commandBridgeBg = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_command_bridge_bg-RrxnxN6ZQnDFzKKmAVEmsw.webp";
const metalTexture = "https://d2xsxph8kpxj0f.cloudfront.net/99123767/4oEPCeDJ6r3wHwvGLnaks8/control_panel_metal_texture-QHpmSP6GtFjG4ZpkUoKZe2.webp";

type DnsAnswer = {
  name?: string;
  type?: number;
  TTL?: number;
  data?: string;
};

const toolIcons: Record<string, typeof Network> = {
  "route-map": Route,
  ping: Activity,
  "dns-lookup": Globe2,
  traceroute: RadioTower,
  subnet: Layers3,
  "edge-capacity": Gauge,
  "failover-check": ShieldCheck,
  "port-check": ServerCog,
  "bgp-asn": Network,
  certificate: CheckCircle2,
  mtu: Cable,
  "change-window": ClipboardList,
};

const dnsTypes = ["A", "AAAA", "CNAME", "MX", "TXT", "NS", "SOA", "CAA"];

const routeHops = [
  { hop: "01", node: "NYC-EDGE-01", region: "US East", latency: "7 ms", loss: "0.00%", status: "Green" },
  { hop: "02", node: "ASH-CORE-02", region: "US East Backbone", latency: "11 ms", loss: "0.01%", status: "Green" },
  { hop: "03", node: "CHI-TRANSIT-01", region: "Central Transit", latency: "18 ms", loss: "0.03%", status: "Watch" },
  { hop: "04", node: "DEN-BACKBONE-03", region: "Mountain Backbone", latency: "26 ms", loss: "0.02%", status: "Green" },
  { hop: "05", node: "SFO-EDGE-02", region: "US West", latency: "34 ms", loss: "0.04%", status: "Watch" },
];

const failoverSteps = [
  "Confirm primary and secondary route advertisements are visible in monitoring.",
  "Validate health-check thresholds against the current maintenance window.",
  "Run pre-change reachability, DNS, and application synthetic checks.",
  "Shift test traffic to alternate path and compare latency, loss, and jitter.",
  "Record rollback trigger, owner, decision time, and post-check evidence.",
];

function typeName(type?: number) {
  const map: Record<number, string> = { 1: "A", 2: "NS", 5: "CNAME", 6: "SOA", 15: "MX", 16: "TXT", 28: "AAAA", 257: "CAA" };
  return type ? map[type] ?? String(type) : "Record";
}

function ipToNumber(ip: string) {
  const parts = ip.split(".").map((part) => Number(part));
  if (parts.length !== 4 || parts.some((part) => Number.isNaN(part) || part < 0 || part > 255)) return null;
  return (((parts[0] * 256 + parts[1]) * 256 + parts[2]) * 256 + parts[3]) >>> 0;
}

function numberToIp(value: number) {
  return [24, 16, 8, 0].map((shift) => (value >>> shift) & 255).join(".");
}

function calculateSubnet(cidr: string) {
  const [ip, prefixRaw] = cidr.trim().split("/");
  const prefix = Number(prefixRaw);
  const ipNumber = ipToNumber(ip || "");
  if (ipNumber === null || Number.isNaN(prefix) || prefix < 0 || prefix > 32) return null;
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const network = ipNumber & mask;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const usable = prefix >= 31 ? Math.max(0, 2 ** (32 - prefix)) : Math.max(0, 2 ** (32 - prefix) - 2);
  return {
    network: numberToIp(network),
    mask: numberToIp(mask),
    wildcard: numberToIp((~mask >>> 0)),
    first: numberToIp(prefix >= 31 ? network : network + 1),
    last: numberToIp(prefix >= 31 ? broadcast : broadcast - 1),
    broadcast: numberToIp(broadcast),
    usable,
  };
}

export default function NetworkTools() {
  const params = useParams<{ toolId?: string }>();
  const activeTool = getNetworkTool(params.toolId);
  const ActiveIcon = toolIcons[activeTool.id] ?? Network;
  const [target, setTarget] = useState("api.company.example");
  const [dnsType, setDnsType] = useState("A");
  const [dnsAnswers, setDnsAnswers] = useState<DnsAnswer[]>([]);
  const [dnsStatus, setDnsStatus] = useState("Ready for DNS-over-HTTPS lookup.");
  const [cidr, setCidr] = useState("10.42.16.0/24");
  const [capacity, setCapacity] = useState({ gateways: 12, utilization: 71, alerts: 3, growth: 18 });
  const subnet = useMemo(() => calculateSubnet(cidr), [cidr]);
  const saturationRisk = Math.min(99, Math.round(capacity.utilization + capacity.alerts * 4 + capacity.growth * 0.6));

  async function runDnsLookup() {
    setDnsStatus("Resolving DNS records through Cloudflare DNS-over-HTTPS...");
    try {
      const response = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(target)}&type=${dnsType}`, {
        headers: { accept: "application/dns-json" },
      });
      const data = await response.json();
      setDnsAnswers(data.Answer ?? []);
      setDnsStatus(data.Answer?.length ? `Resolved ${data.Answer.length} ${dnsType} record(s).` : "Lookup completed, but no records were returned for this target/type.");
    } catch {
      setDnsAnswers([]);
      setDnsStatus("Browser lookup was blocked or unavailable. Use the generated command packet below from an approved operations terminal.");
    }
  }

  const commandPacket = [
    `ping -c 5 ${target}`,
    `nslookup -type=${dnsType} ${target}`,
    `traceroute ${target}`,
    `mtr --report --report-cycles 20 ${target}`,
    `dig +trace ${target}`,
    `nc -vz ${target} 443`,
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#070a0d] text-slate-100 selection:bg-cyan-300/30 selection:text-cyan-50">
      <div className="fixed inset-0 bg-cover bg-center opacity-38" style={{ backgroundImage: `url(${commandBridgeBg})` }} aria-hidden="true" />
      <div className="fixed inset-0 opacity-[0.14] mix-blend-screen" style={{ backgroundImage: `url(${metalTexture})`, backgroundSize: "cover", backgroundPosition: "center" }} aria-hidden="true" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_76%_12%,rgba(34,211,238,0.24),transparent_30%),linear-gradient(115deg,rgba(7,10,13,0.98)_0%,rgba(7,10,13,0.78)_50%,rgba(7,10,13,0.97)_100%)]" aria-hidden="true" />

      <div className="relative mx-auto grid min-h-screen w-full max-w-[1560px] gap-5 px-5 py-5 sm:px-7 lg:px-9">
        <header className="grid gap-4 border border-white/10 bg-black/45 px-5 py-4 backdrop-blur-2xl lg:grid-cols-[1fr_auto]">
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/teams/network-operations" className="group grid h-12 w-12 place-items-center border border-cyan-300/35 bg-cyan-300/10 text-cyan-100 transition duration-300 hover:-translate-x-0.5 hover:border-cyan-100 hover:bg-cyan-300/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70" aria-label="Return to network operations">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div className="grid h-12 w-12 place-items-center border border-cyan-300/40 bg-cyan-300/10 shadow-[0_0_34px_rgba(34,211,238,0.18)]">
              <ActiveIcon className="h-6 w-6 text-cyan-200" />
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.42em] text-cyan-200/80">Network Engineering Toolset</p>
              <h1 className="font-display text-3xl font-semibold uppercase tracking-[0.08em] text-white sm:text-4xl">{activeTool.label}</h1>
            </div>
          </div>
          <Link href="/tools/network" className="self-center border border-cyan-300/35 bg-cyan-300/12 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-50 transition duration-300 hover:border-cyan-100 hover:bg-cyan-300/20">
            Complete Tool Index
          </Link>
        </header>

        <section className="grid gap-5 xl:grid-cols-[330px_1fr]">
          <aside className="grid content-start gap-3 border border-white/10 bg-slate-950/74 p-4 backdrop-blur-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Engineer Operations</p>
            <Link href="/map" className="group grid gap-2 border border-amber-200/70 bg-amber-300 px-3 py-3 text-left text-slate-950 transition duration-300 hover:border-amber-50 hover:bg-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-100">
              <span className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em]"><span className="flex items-center gap-2"><MapPinned className="h-4 w-4" /> U.S. Network Map</span><ChevronRight className="h-4 w-4" /></span>
              <span className="text-xs leading-5 text-slate-800">Open state health cartography, then drill down from state to city to data-center devices.</span>
            </Link>
            {networkToolCatalog.map((tool) => {
              const Icon = toolIcons[tool.id] ?? Cpu;
              const selected = tool.id === activeTool.id;
              return (
                <Link key={tool.id} href={`/tools/network/${tool.id}`} className={`group grid gap-2 border px-3 py-3 text-left transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200/70 ${selected ? "border-cyan-100 bg-cyan-300/18 text-cyan-50 shadow-[0_0_26px_rgba(34,211,238,0.18)]" : "border-cyan-300/16 bg-black/25 text-slate-300 hover:border-cyan-200/65 hover:bg-cyan-300/10"}`}>
                  <span className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em]"><span className="flex items-center gap-2"><Icon className="h-4 w-4 text-cyan-200" /> {tool.label}</span><ChevronRight className="h-4 w-4 text-cyan-200" /></span>
                  <span className="text-xs leading-5 text-slate-500">{tool.summary}</span>
                </Link>
              );
            })}
          </aside>

          <section className="grid gap-5">
            <article className="border border-cyan-300/24 bg-black/48 p-5 backdrop-blur-2xl">
              <div className="mb-5 grid gap-4 border-b border-white/10 pb-5 lg:grid-cols-[1fr_420px]">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Active Tool Mission</p>
                  <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.04em] text-white">{activeTool.summary}</h2>
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">Use this page as the operational launch surface for route inspection, DNS evidence, capacity triage, failover preparation, and architecture review packets. Browser-safe tools run here; terminal-only checks are generated as approved command packets.</p>
                </div>
                <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                  {[['Owner', activeTool.owner], ['Status', activeTool.status], ['Target', target]].map(([label, value]) => (
                    <div key={label} className="border border-white/10 bg-white/[0.035] px-4 py-3">
                      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">{label}</p>
                      <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-cyan-100">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
                <label className="grid gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">Target Host / Domain / Service</span>
                  <input value={target} onChange={(event) => setTarget(event.target.value)} className="border border-cyan-300/24 bg-slate-950/85 px-4 py-3 font-mono text-sm text-cyan-50 outline-none transition duration-300 focus:border-cyan-100 focus:ring-2 focus:ring-cyan-300/25" />
                </label>
                <button type="button" onClick={runDnsLookup} className="self-end border border-amber-200 bg-amber-300 px-5 py-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-950 transition duration-300 hover:bg-amber-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-100">
                  Run DNS Lookup
                </button>
              </div>
            </article>

            <section className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
              <article className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-2xl">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Route Map Tool</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Critical path routing and anomaly review</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">Maps the path between source, backbone, transit, and edge. Use it to inspect latency, loss, and failover-sensitive hops.</p>
                  </div>
                  <Route className="h-6 w-6 shrink-0 text-cyan-200" />
                </div>
                <div className="grid gap-3">
                  {routeHops.map((hop, index) => (
                    <div key={hop.node} className="grid gap-3 border border-cyan-300/16 bg-cyan-300/[0.055] p-3 sm:grid-cols-[70px_1fr_100px_90px]">
                      <div className="grid h-12 w-12 place-items-center border border-cyan-300/35 bg-black/40 font-mono text-xs text-cyan-100">{hop.hop}</div>
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.14em] text-cyan-50">{hop.node}</p>
                        <p className="mt-1 text-xs text-slate-500">{hop.region}{index === 2 ? " · monitor for packet-loss concentration" : ""}</p>
                      </div>
                      <p className="self-center font-mono text-xs text-cyan-100">{hop.latency}</p>
                      <p className={`self-center font-mono text-xs uppercase tracking-[0.14em] ${hop.status === "Watch" ? "text-amber-200" : "text-emerald-200"}`}>{hop.loss} · {hop.status}</p>
                    </div>
                  ))}
                </div>
              </article>

              <article className="border border-white/10 bg-slate-950/72 p-5 backdrop-blur-2xl">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">DNS / NSLookup</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Resolve public DNS evidence</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{dnsStatus}</p>
                  </div>
                  <Search className="h-6 w-6 shrink-0 text-cyan-200" />
                </div>
                <label className="mb-4 grid gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">Record Type</span>
                  <select value={dnsType} onChange={(event) => setDnsType(event.target.value)} className="border border-cyan-300/24 bg-slate-950/85 px-3 py-3 font-mono text-xs uppercase tracking-[0.16em] text-cyan-100 outline-none focus:border-cyan-100 focus:ring-2 focus:ring-cyan-300/25">
                    {dnsTypes.map((type) => <option key={type} value={type} className="bg-slate-950">{type}</option>)}
                  </select>
                </label>
                <div className="grid max-h-[260px] gap-2 overflow-auto">
                  {(dnsAnswers.length ? dnsAnswers : [{ name: target, type: 1, TTL: 300, data: "Run lookup to populate live records" }]).map((answer, index) => (
                    <div key={`${answer.data}-${index}`} className="border border-white/10 bg-black/30 px-3 py-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-200">{typeName(answer.type)} · TTL {answer.TTL ?? "—"}</p>
                      <p className="mt-1 break-all font-mono text-xs text-slate-300">{answer.data}</p>
                    </div>
                  ))}
                </div>
              </article>
            </section>

            <section className="grid gap-5 xl:grid-cols-3">
              <article className="border border-white/10 bg-black/42 p-5 backdrop-blur-2xl">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Subnet / CIDR Calculator</p>
                <input value={cidr} onChange={(event) => setCidr(event.target.value)} className="mt-4 w-full border border-cyan-300/24 bg-slate-950/85 px-4 py-3 font-mono text-sm text-cyan-50 outline-none focus:border-cyan-100 focus:ring-2 focus:ring-cyan-300/25" />
                <div className="mt-4 grid gap-2">
                  {subnet ? Object.entries(subnet).map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between border border-white/10 bg-white/[0.035] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em]"><span className="text-slate-500">{label}</span><span className="text-cyan-100">{String(value)}</span></div>
                  )) : <p className="text-sm text-amber-200">Enter a valid IPv4 CIDR such as 10.42.16.0/24.</p>}
                </div>
              </article>

              <article className="border border-white/10 bg-black/42 p-5 backdrop-blur-2xl">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Edge Capacity Planner</p>
                <div className="mt-4 grid gap-3">
                  {Object.entries(capacity).map(([key, value]) => (
                    <label key={key} className="grid gap-1">
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-slate-500">{key}</span>
                      <input type="number" value={value} onChange={(event) => setCapacity((current) => ({ ...current, [key]: Number(event.target.value) }))} className="border border-cyan-300/20 bg-slate-950/85 px-3 py-2 font-mono text-xs text-cyan-50 outline-none focus:border-cyan-100" />
                    </label>
                  ))}
                </div>
                <div className="mt-4 border border-amber-300/30 bg-amber-300/10 p-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-200">Saturation Risk</p>
                  <p className="mt-1 font-mono text-3xl text-amber-100">{saturationRisk}%</p>
                  <p className="mt-2 text-xs leading-5 text-slate-400">Recommendation: add edge headroom or shift traffic when risk exceeds 75%.</p>
                </div>
              </article>

              <article className="border border-white/10 bg-black/42 p-5 backdrop-blur-2xl">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Failover Confidence Check</p>
                <div className="mt-4 grid gap-2">
                  {failoverSteps.map((step, index) => (
                    <div key={step} className="grid grid-cols-[34px_1fr] gap-3 border border-white/10 bg-white/[0.035] px-3 py-3">
                      <span className="grid h-7 w-7 place-items-center border border-cyan-300/30 bg-cyan-300/10 font-mono text-[10px] text-cyan-100">{index + 1}</span>
                      <span className="text-xs leading-5 text-slate-300">{step}</span>
                    </div>
                  ))}
                </div>
              </article>
            </section>

            <article className="border border-cyan-300/22 bg-cyan-300/[0.075] p-5 backdrop-blur-2xl">
              <div className="mb-4 flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-200">Generated Operations Packet</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-white">Terminal commands for approved network workstations</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">Browsers cannot run ICMP ping, traceroute, raw port scans, or internal network tests directly. This packet gives network engineers the correct commands to run in an authorized terminal.</p>
                </div>
                <Zap className="h-6 w-6 text-cyan-200" />
              </div>
              <div className="grid gap-2 md:grid-cols-2">
                {commandPacket.map((command) => (
                  <code key={command} className="block border border-white/10 bg-slate-950/85 px-3 py-3 font-mono text-xs text-cyan-100">{command}</code>
                ))}
              </div>
            </article>
          </section>
        </section>
      </div>
    </main>
  );
}
