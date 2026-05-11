// Design Philosophy: Swiss aerospace mission-control geography model with deterministic health rollups for state, city, and data-center drill-downs.

export type HealthStatus = "black" | "red" | "yellow";

export type NetworkState = {
  code: string;
  name: string;
  row: number;
  col: number;
  health: HealthStatus;
  deviceCount: number;
  cityCount: number;
  incidentCount: number;
  latency: number;
};

export type NetworkCity = {
  slug: string;
  name: string;
  region: string;
  health: HealthStatus;
  dataCenters: number;
  devices: number;
  incidents: number;
  latency: number;
};

export type NetworkDevice = {
  id: string;
  role: string;
  dataCenter: string;
  ip: string;
  health: HealthStatus;
  uptime: string;
  alert: string;
  action: string;
};

export const healthTheme: Record<HealthStatus, { label: string; fill: string; text: string; border: string; glow: string; description: string }> = {
  black: {
    label: "Black / Outage",
    fill: "#020204",
    text: "text-white",
    border: "border-white/60",
    glow: "shadow-[0_0_28px_rgba(255,255,255,0.18)]",
    description: "Device health is below service threshold or dark telemetry is present.",
  },
  red: {
    label: "Red / Critical",
    fill: "#ef1d2f",
    text: "text-red-50",
    border: "border-red-200/70",
    glow: "shadow-[0_0_30px_rgba(239,29,47,0.32)]",
    description: "Critical alerts require active network engineering response.",
  },
  yellow: {
    label: "Yellow / Degraded",
    fill: "#f7c948",
    text: "text-slate-950",
    border: "border-yellow-200/80",
    glow: "shadow-[0_0_28px_rgba(247,201,72,0.28)]",
    description: "Device health is degraded and should be watched or remediated.",
  },
};

export const networkStates: NetworkState[] = [
  { code: "WA", name: "Washington", row: 1, col: 2, health: "yellow", deviceCount: 184, cityCount: 3, incidentCount: 5, latency: 22 },
  { code: "MT", name: "Montana", row: 1, col: 4, health: "yellow", deviceCount: 78, cityCount: 2, incidentCount: 2, latency: 31 },
  { code: "ND", name: "North Dakota", row: 1, col: 6, health: "black", deviceCount: 44, cityCount: 2, incidentCount: 4, latency: 48 },
  { code: "MN", name: "Minnesota", row: 1, col: 8, health: "yellow", deviceCount: 132, cityCount: 3, incidentCount: 3, latency: 24 },
  { code: "WI", name: "Wisconsin", row: 1, col: 9, health: "yellow", deviceCount: 104, cityCount: 2, incidentCount: 2, latency: 21 },
  { code: "MI", name: "Michigan", row: 1, col: 11, health: "red", deviceCount: 151, cityCount: 3, incidentCount: 7, latency: 36 },
  { code: "ME", name: "Maine", row: 1, col: 15, health: "yellow", deviceCount: 52, cityCount: 2, incidentCount: 1, latency: 29 },
  { code: "OR", name: "Oregon", row: 2, col: 2, health: "yellow", deviceCount: 126, cityCount: 3, incidentCount: 3, latency: 25 },
  { code: "ID", name: "Idaho", row: 2, col: 3, health: "yellow", deviceCount: 67, cityCount: 2, incidentCount: 2, latency: 28 },
  { code: "WY", name: "Wyoming", row: 2, col: 5, health: "yellow", deviceCount: 46, cityCount: 2, incidentCount: 1, latency: 33 },
  { code: "SD", name: "South Dakota", row: 2, col: 6, health: "yellow", deviceCount: 57, cityCount: 2, incidentCount: 2, latency: 32 },
  { code: "IA", name: "Iowa", row: 2, col: 8, health: "yellow", deviceCount: 89, cityCount: 2, incidentCount: 2, latency: 23 },
  { code: "IL", name: "Illinois", row: 2, col: 9, health: "red", deviceCount: 219, cityCount: 4, incidentCount: 8, latency: 35 },
  { code: "IN", name: "Indiana", row: 2, col: 10, health: "yellow", deviceCount: 111, cityCount: 2, incidentCount: 3, latency: 25 },
  { code: "OH", name: "Ohio", row: 2, col: 11, health: "yellow", deviceCount: 143, cityCount: 3, incidentCount: 3, latency: 24 },
  { code: "PA", name: "Pennsylvania", row: 2, col: 12, health: "yellow", deviceCount: 176, cityCount: 3, incidentCount: 4, latency: 24 },
  { code: "NY", name: "New York", row: 2, col: 13, health: "red", deviceCount: 244, cityCount: 4, incidentCount: 9, latency: 38 },
  { code: "VT", name: "Vermont", row: 2, col: 14, health: "yellow", deviceCount: 38, cityCount: 1, incidentCount: 1, latency: 27 },
  { code: "NH", name: "New Hampshire", row: 2, col: 15, health: "yellow", deviceCount: 42, cityCount: 1, incidentCount: 1, latency: 26 },
  { code: "CA", name: "California", row: 3, col: 1, health: "red", deviceCount: 386, cityCount: 5, incidentCount: 11, latency: 41 },
  { code: "NV", name: "Nevada", row: 3, col: 2, health: "yellow", deviceCount: 95, cityCount: 2, incidentCount: 2, latency: 29 },
  { code: "UT", name: "Utah", row: 3, col: 4, health: "yellow", deviceCount: 112, cityCount: 2, incidentCount: 2, latency: 27 },
  { code: "CO", name: "Colorado", row: 3, col: 5, health: "yellow", deviceCount: 155, cityCount: 3, incidentCount: 4, latency: 26 },
  { code: "NE", name: "Nebraska", row: 3, col: 7, health: "yellow", deviceCount: 72, cityCount: 2, incidentCount: 1, latency: 24 },
  { code: "MO", name: "Missouri", row: 3, col: 8, health: "yellow", deviceCount: 127, cityCount: 3, incidentCount: 3, latency: 25 },
  { code: "KY", name: "Kentucky", row: 3, col: 10, health: "yellow", deviceCount: 91, cityCount: 2, incidentCount: 2, latency: 24 },
  { code: "WV", name: "West Virginia", row: 3, col: 11, health: "yellow", deviceCount: 53, cityCount: 2, incidentCount: 1, latency: 25 },
  { code: "VA", name: "Virginia", row: 3, col: 12, health: "red", deviceCount: 236, cityCount: 4, incidentCount: 8, latency: 34 },
  { code: "MD", name: "Maryland", row: 3, col: 13, health: "yellow", deviceCount: 118, cityCount: 2, incidentCount: 2, latency: 22 },
  { code: "DE", name: "Delaware", row: 3, col: 14, health: "yellow", deviceCount: 36, cityCount: 1, incidentCount: 1, latency: 23 },
  { code: "MA", name: "Massachusetts", row: 3, col: 15, health: "red", deviceCount: 168, cityCount: 3, incidentCount: 6, latency: 32 },
  { code: "AZ", name: "Arizona", row: 4, col: 3, health: "yellow", deviceCount: 138, cityCount: 3, incidentCount: 3, latency: 28 },
  { code: "NM", name: "New Mexico", row: 4, col: 4, health: "yellow", deviceCount: 83, cityCount: 2, incidentCount: 2, latency: 31 },
  { code: "KS", name: "Kansas", row: 4, col: 7, health: "yellow", deviceCount: 86, cityCount: 2, incidentCount: 2, latency: 24 },
  { code: "AR", name: "Arkansas", row: 4, col: 8, health: "yellow", deviceCount: 73, cityCount: 2, incidentCount: 2, latency: 26 },
  { code: "TN", name: "Tennessee", row: 4, col: 9, health: "red", deviceCount: 154, cityCount: 3, incidentCount: 6, latency: 33 },
  { code: "NC", name: "North Carolina", row: 4, col: 11, health: "yellow", deviceCount: 146, cityCount: 3, incidentCount: 3, latency: 25 },
  { code: "SC", name: "South Carolina", row: 4, col: 12, health: "yellow", deviceCount: 88, cityCount: 2, incidentCount: 2, latency: 25 },
  { code: "NJ", name: "New Jersey", row: 4, col: 14, health: "red", deviceCount: 171, cityCount: 3, incidentCount: 7, latency: 34 },
  { code: "CT", name: "Connecticut", row: 4, col: 15, health: "yellow", deviceCount: 74, cityCount: 2, incidentCount: 2, latency: 23 },
  { code: "OK", name: "Oklahoma", row: 5, col: 6, health: "yellow", deviceCount: 92, cityCount: 2, incidentCount: 2, latency: 26 },
  { code: "LA", name: "Louisiana", row: 5, col: 8, health: "red", deviceCount: 121, cityCount: 3, incidentCount: 6, latency: 37 },
  { code: "MS", name: "Mississippi", row: 5, col: 9, health: "yellow", deviceCount: 64, cityCount: 2, incidentCount: 2, latency: 29 },
  { code: "AL", name: "Alabama", row: 5, col: 10, health: "yellow", deviceCount: 82, cityCount: 2, incidentCount: 2, latency: 27 },
  { code: "GA", name: "Georgia", row: 5, col: 11, health: "red", deviceCount: 226, cityCount: 4, incidentCount: 8, latency: 35 },
  { code: "RI", name: "Rhode Island", row: 5, col: 15, health: "yellow", deviceCount: 31, cityCount: 1, incidentCount: 1, latency: 23 },
  { code: "TX", name: "Texas", row: 6, col: 6, health: "red", deviceCount: 354, cityCount: 5, incidentCount: 10, latency: 39 },
  { code: "FL", name: "Florida", row: 6, col: 12, health: "red", deviceCount: 251, cityCount: 4, incidentCount: 8, latency: 36 },
  { code: "AK", name: "Alaska", row: 7, col: 1, health: "black", deviceCount: 41, cityCount: 2, incidentCount: 4, latency: 62 },
  { code: "HI", name: "Hawaii", row: 7, col: 3, health: "yellow", deviceCount: 49, cityCount: 2, incidentCount: 2, latency: 58 },
];

const citySeeds = ["Metro Core", "Edge Campus", "Data Harbor", "Recovery Zone", "Exchange Point"];
const roles = ["Core Router", "Border Firewall", "Load Balancer", "Spine Switch", "DNS Resolver", "WAN Optimizer", "Storage Fabric", "Telemetry Collector"];

export function stateSlug(code: string) {
  return code.toLowerCase();
}

export function citySlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function getNetworkState(code?: string) {
  return networkStates.find((state) => state.code.toLowerCase() === (code ?? "").toLowerCase());
}

export function getStateCities(code?: string): NetworkCity[] {
  const state = getNetworkState(code);
  if (!state) return [];
  return Array.from({ length: state.cityCount }, (_, index) => {
    const health: HealthStatus = index === 0 ? state.health : state.health === "black" && index === 1 ? "red" : index % 3 === 0 ? "red" : "yellow";
    return {
      slug: citySlug(`${state.name} ${citySeeds[index]}`),
      name: `${state.name} ${citySeeds[index]}`,
      region: `${state.code}-${String(index + 1).padStart(2, "0")}`,
      health,
      dataCenters: index === 0 ? 2 : 1,
      devices: Math.max(12, Math.round(state.deviceCount / state.cityCount) - index * 4),
      incidents: Math.max(0, Math.round(state.incidentCount / state.cityCount) + (index === 0 ? 1 : 0)),
      latency: state.latency + index * 3,
    };
  });
}

export function getNetworkCity(code?: string, slug?: string) {
  return getStateCities(code).find((city) => city.slug === slug);
}

export function getCityDevices(code?: string, slug?: string): NetworkDevice[] {
  const state = getNetworkState(code);
  const city = getNetworkCity(code, slug) ?? getStateCities(code)[0];
  if (!state || !city) return [];
  return Array.from({ length: Math.min(12, Math.max(6, Math.round(city.devices / 8))) }, (_, index) => {
    const health: HealthStatus = index === 0 ? city.health : index % 5 === 0 ? "red" : index % 4 === 0 ? "black" : "yellow";
    const dc = `${state.code}-${city.region}-DC${(index % city.dataCenters) + 1}`;
    return {
      id: `${state.code}-${city.region}-${String(index + 1).padStart(3, "0")}`,
      role: roles[index % roles.length],
      dataCenter: dc,
      ip: `10.${state.row}${state.col}.${index + 10}.${(index * 17 + state.col) % 254}`,
      health,
      uptime: health === "black" ? "0.00%" : health === "red" ? "97.41%" : "99.72%",
      alert: health === "black" ? "No telemetry heartbeat; isolate and restore management path." : health === "red" ? "Critical loss or saturation; open incident bridge." : "Degraded threshold; monitor and schedule remediation.",
      action: health === "black" ? "Dispatch recovery runbook" : health === "red" ? "Run failover confidence check" : "Queue capacity and path review",
    };
  });
}

export function healthTotals() {
  return networkStates.reduce(
    (totals, state) => {
      totals[state.health] += 1;
      totals.devices += state.deviceCount;
      totals.incidents += state.incidentCount;
      return totals;
    },
    { black: 0, red: 0, yellow: 0, devices: 0, incidents: 0 } as Record<HealthStatus, number> & { devices: number; incidents: number },
  );
}
