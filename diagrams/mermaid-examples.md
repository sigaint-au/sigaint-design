# Sigaint Mermaid.js Diagram Examples

Use `diagrams/mermaid-dark.json` (Obsidian consoles & dark docs) or `diagrams/mermaid-light.json` (client proposals, SOWs, print PDFs).

## Example 1: Managed Linux Edge Architecture (Flowchart)

```mermaid
%%{init: {
  "theme": "base",
  "themeVariables": {
    "darkMode": true,
    "background": "#0B0F14",
    "primaryColor": "#131920",
    "primaryTextColor": "#E6EDF3",
    "primaryBorderColor": "#3B9EFF",
    "lineColor": "#6B7E96",
    "clusterBkg": "#070A0E",
    "clusterBorder": "#27313E"
  }
}}%%
flowchart LR
    Internet["Client Traffic\n(TLS 1.3 / HTTPS)"] --> Edge

    subgraph Edge ["Sigaint Managed Edge (Sarissa)"]
        Caddy["Caddy Reverse Proxy\n+ WireGuard Mesh"]
        Filter["Perimeter Telemetry\n& Policy Engine"]
        Caddy --> Filter
    end

    subgraph Core ["Customer Linux Cluster"]
        App1["systemd Service\nnode-au-01"]
        App2["systemd Service\nnode-au-02"]
        DB[("PostgreSQL HA\nPrimary / Replica")]
    end

    Filter --> App1
    Filter --> App2
    App1 --> DB
    App2 --> DB
```

## Example 2: Automated Patch & Verification Pipeline (Sequence)

```mermaid
sequenceDiagram
    participant Ops as Sigaint Managed Ops
    participant Git as GitOps Config Repo
    participant Fleet as Linux Fleet (RHEL/Debian)
    participant Mon as Prometheus / Alertmanager

    Ops->>Git: Merge kernel & package pin PR
    Git->>Fleet: Trigger Ansible canary rollout (10%)
    Fleet->>Mon: Emit health & latency telemetry
    Mon-->>Ops: Canary healthy (0 errors, p99 < 12ms)
    Ops->>Fleet: Promote rolling update to remaining 90%
```

## CLI Rendering with `mermaid-cli` (`mmdc`)

```bash
# Render dark obsidian architecture diagram
mmdc -i architecture.mmd -o architecture-dark.svg -c diagrams/mermaid-dark.json -b '#0B0F14'

# Render light proposal diagram for print / PDF
mmdc -i architecture.mmd -o architecture-light.svg -c diagrams/mermaid-light.json -b '#FFFFFF'
```
