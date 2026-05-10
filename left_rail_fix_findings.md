# Left-Rail Fix Validation Findings

The homepage now renders the left rail as labeled controls rather than unlabeled icon-only squares. The three controls are visible as `Pulse`, `Perf`, and `Actions`, each with a secondary status label and a full purpose label: `System Pulse`, `Performance`, and `Fast Actions`.

The controls now perform visible actions. Selecting `Perf` updates the active mode panel to `Performance`, changes the mission state heading to `Capacity and latency command view`, updates the metrics to throughput, latency, backlog, and load, and changes the action link to `Open Perf Detail`. Selecting `Actions` updates the active mode panel to `Fast Actions`, changes the mission state heading to `Action queue and intervention layer`, updates the metrics to approvals, rollbacks, triggers, and owners, and changes the action link to `Open Actions Detail`.

The browser preview confirmed the labeled buttons are exposed as interactive elements and the page continues to render the six existing control-card links beneath the command panel.
