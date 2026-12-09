# 03 — Typography & Tabular Numerals

Sigaint uses a **Hybrid Engineering Stack** that keeps the geometric personality of Sigaint's original **Arboria** display identity while upgrading dense UI copy to Primer-grade readability and locking Linux/telemetry data to crisp monospace.

---

## Font Stack Tokens

| Role | CSS Token | Font Stack | Use For |
| :--- | :--- | :--- | :--- |
| **Display / Headings** | `--fontStack-display` | `'Arboria', 'Plus Jakarta Sans', 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif` | `h1`–`h3`, hero titles, product sub-brand names |
| **UI & Body** | `--fontStack-sansSerif` | `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif` | Body copy, buttons, forms, navigation, tables |
| **Code & Telemetry** | `--fontStack-monospace` | `'JetBrains Mono', ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace` | CLI commands, logs, IPs, CIDRs, ASNs, Ref IDs, timestamps |

### Open-Source Web Font Loading (Zero License Friction)
When `Arboria` is not commercially licensed for a web property, load the open-source stack from Google Fonts or `@fontsource`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700&display=swap" rel="stylesheet" />
```

---

## Primer-Aligned Type Scale

| Role | Size Token | Value | Line Height | Weight | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero** | `--text-display-size` | `2.5rem` (40px) | `1.2` | `700` | `-0.025em` |
| **Title Large (`h1`)** | `--text-title-size-large` | `2rem` (32px) | `1.25` | `700` | `-0.02em` |
| **Title Medium (`h2`)** | `--text-title-size-medium` | `1.5rem` (24px) | `1.333` | `700` | `-0.015em` |
| **Subtitle** | `--text-subtitle-size` | `1.25rem` (20px) | `1.5` | `500` | `0` |
| **Title Small (`h3`)** | `--text-title-size-small` | `1rem` (16px) | `1.5` | `600` | `0` |
| **Body Large (Comfortable)** | `--text-body-size-large` | `1rem` (16px) | `1.5` | `400` | `0` |
| **Body Medium (Compact)** | `--text-body-size-medium` | `0.875rem` (14px) | `1.4285` | `400` | `0` |
| **Body Small / Caption** | `--text-body-size-small` | `0.75rem` (12px) | `1.666` | `400` | `0` |
| **Table Header / Kicker** | `--text-kicker-size` | `0.6875rem` (11px) | `1.4` | `600` UPPER | `+0.08em` |
| **Code Block** | `--text-codeBlock-size` | `0.8125rem` (13px) | `1.5385` | `400` | `0` |

---

## Mandatory `tabular-nums` Rule

Every dynamic number, IP address, CIDR range, ASN, timestamp, uptime counter, or request metric **must** apply `.sg-mono .sg-tabular` (`font-variant-numeric: tabular-nums`). This guarantees columns stay vertically aligned and eliminates horizontal jitter during HTMX or WebSocket polling refreshes.

```css
.metric-value {
  font-family: var(--fontStack-monospace);
  font-variant-numeric: tabular-nums;
}
```
