# Sigaint Brand Voice & UX Writing Guide

Sigaint delivers **Linux consulting, custom software development, and managed services**. Our words should feel identical to our visual design: calm, precise, grounded in real systems engineering, and allergic to hype.

---

## Core Voice Attributes

| Attribute | What It Means | Example (DO) | Counter-Example (DON'T) |
| :--- | :--- | :--- | :--- |
| **Calm & Deterministic** | State facts clearly without alarmism or drama. | `Edge node edge-syd-02 missed 2 heartbeats. Failover active.` | `CRITICAL ALERT! Your infrastructure is under attack!` |
| **Technically Specific** | Name real mechanisms (systemd, WireGuard, PostgreSQL, SLOs) over vague promises. | `Zero-downtime kernel upgrades via canary cohorts and automated rollback.` | `Next-gen AI-powered cloud synergy for maximum agility.` |
| **Concise & Scannable** | Front-load the action or status. Respect engineers' time. | `Apply policy (3 nodes)` | `Click here to proceed with deploying your new policy configuration` |
| **Accountable & Honest** | Own tradeoffs, limits, and next steps directly. | `Request blocked (HTTP 403). Quote Ref ID sg-9a4f2c1b to support.` | `Oops! Something went wrong! Please try again later :(` |

---

## UI Microcopy Standards

### Buttons & Actions
- Use **sentence case** **`Verb + object`** (`Deploy policy`, `Rotate key`, `Drain node`, `Export audit log`).
- Avoid ambiguous single-word labels (`OK`, `Submit`, `Yes`) on destructive or state-changing modals.
- Destructive buttons must state the consequence (`Revoke certificate`, `Terminate instance`).

### Status Pills & Telemetry Labels
- Keep pills to **1–2 words** (`Online`, `Degraded`, `Draining`, `Synced`, `Canary`, `HTTP 403`).
- Use consistent casing: **sentence case** for human statuses (`Pending approval`, `Canary patch`, `Fleet synced`) and lowercase monospace for technical identifiers (`trusted_proxy`, `v3.0.0`, `sg-9a4f2c1b`). Proper nouns and technical acronyms (`CIDR`, `TLS`, `API`, `SSH`, `HTTP`, `WireGuard`) keep their standard capitalization.

### Error & Empty States (Blankslates)
Always follow the 3-part formula:
1. **What happened** (plain factual statement)
2. **Why / Technical context** (concise monospace ref ID or condition when relevant)
3. **What to do next** (single clear CTA button or CLI command)

### Service Pillar Terminology
- **Linux Consulting**: Architecture audits, kernel/performance tuning, migration, security hardening, Ansible/Terraform IaC.
- **Software Development**: Production systems in Go, Rust, Python, TypeScript; APIs, telemetry tooling, internal platforms.
- **Managed Services**: 24/7 fleet operations, automated patching, observability, backup verification, incident response.
