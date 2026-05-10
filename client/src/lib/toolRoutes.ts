// Design Philosophy: Swiss aerospace mission-control routing schema that turns executive action cards into explicit operational workbench destinations.

export type ToolRoute = {
  label: string;
  href: string;
  toolId: string;
  family: "network" | "operations";
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const networkActionMap: Record<string, string> = {
  "inspect-route-map": "route-map",
  "tune-edge-capacity": "edge-capacity",
  "run-failover-confidence-check": "failover-check",
};

export function getActionToolRoute(teamSlug: string, actionLabel: string): ToolRoute {
  const actionSlug = slugify(actionLabel);
  const isNetworkTeam = teamSlug === "network-operations";
  const networkToolId = networkActionMap[actionSlug];

  if (isNetworkTeam && networkToolId) {
    return {
      label: actionLabel,
      href: `/tools/network/${networkToolId}`,
      toolId: networkToolId,
      family: "network",
    };
  }

  return {
    label: actionLabel,
    href: `/tools/action/${teamSlug}/${actionSlug}`,
    toolId: actionSlug,
    family: "operations",
  };
}

export const networkToolCatalog = [
  { id: "route-map", label: "Route Map", summary: "Inspect critical path routing, latency, packet loss, region health, and hop anomalies.", owner: "Network Ops", status: "Open" },
  { id: "ping", label: "Ping / Reachability", summary: "Generate browser-safe reachability probes, latency estimates, and escalation commands.", owner: "Network Ops", status: "Ready" },
  { id: "dns-lookup", label: "NSLookup / DNS", summary: "Resolve A, AAAA, CNAME, MX, TXT, NS, SOA, and CAA records using DNS-over-HTTPS.", owner: "Network Ops", status: "Ready" },
  { id: "traceroute", label: "Traceroute Path", summary: "Build traceroute-style path reviews and hop-by-hop investigation packets.", owner: "Network Architecture", status: "Ready" },
  { id: "subnet", label: "Subnet / CIDR", summary: "Calculate usable ranges, masks, wildcard masks, broadcast addresses, and address capacity.", owner: "Network Architecture", status: "Ready" },
  { id: "edge-capacity", label: "Edge Capacity", summary: "Model gateway saturation, capacity headroom, alert density, and expansion recommendations.", owner: "Platform Ops", status: "Active" },
  { id: "failover-check", label: "Failover Check", summary: "Validate route alternatives, recovery objective posture, and maintenance readiness.", owner: "SRE", status: "Ready" },
  { id: "port-check", label: "Port Matrix", summary: "Create firewall, ACL, NAT, and service-port verification packets.", owner: "Network Security", status: "Ready" },
  { id: "bgp-asn", label: "BGP / ASN Review", summary: "Document prefix ownership, peer posture, route policy, and advertised path intent.", owner: "Network Architecture", status: "Ready" },
  { id: "certificate", label: "TLS Certificate", summary: "Prepare browser-safe TLS review checklists and renewal-risk evidence.", owner: "Platform Ops", status: "Ready" },
  { id: "mtu", label: "MTU / Fragmentation", summary: "Plan jumbo-frame, tunnel overhead, fragmentation, and PMTUD validation tasks.", owner: "Network Ops", status: "Ready" },
  { id: "change-window", label: "Change Window", summary: "Assemble pre-checks, rollback plans, approvals, and post-change validation steps.", owner: "Change Control", status: "Ready" },
] as const;

export type NetworkToolId = (typeof networkToolCatalog)[number]["id"];

export function getNetworkTool(toolId?: string) {
  return networkToolCatalog.find((tool) => tool.id === toolId) ?? networkToolCatalog[0];
}
