# 07 — Linux CLI & Terminal Themes

Sigaint's engineers live in terminals, SSH sessions, `tmux`, and custom Go/Python CLIs. Every terminal theme in `cli/` maps directly to the **Arctic Blue & Obsidian** palette so screenshots, live demos, and internal tooling match our web interfaces seamlessly.

---

## Canonical 16-Color ANSI Mapping (Obsidian Dark)

Source of truth: [cli/ansi-palette.json](../cli/ansi-palette.json)

| ANSI Slot | Normal Hex | Bright Hex | Semantic Role in Linux/CLI |
| :--- | :--- | :--- | :--- |
| **Background / FG** | `#0B0F14` | `#E6EDF3` | Obsidian canvas & crisp off-white primary text |
| **Cursor / Selection** | `#3B9EFF` | `#1A3A5C` | Arctic Blue cursor & high-legibility selection |
| **Black (0 / 8)** | `#131920` | `#6B7E96` | Surface / comments & dimmed metadata |
| **Red (1 / 9)** | `#F85149` | `#FF7B72` | Errors, failed units, diff removals |
| **Green (2 / 10)** | `#3FB950` | `#56D364` | `active (running)`, passing tests, diff additions |
| **Yellow (3 / 11)** | `#E3B341` | `#F0C65A` | Warnings, degraded states, modified git files |
| **Blue (4 / 12)** | `#58A6FF` | `#79C0FF` | Directories, flags, primary interactive focus |
| **Magenta (5 / 13)** | `#A371F7` | `#BC8CFF` | Branches, tags, symlinks, special identifiers |
| **Cyan (6 / 14)** | `#22D3EE` | `#67E8F9` | IPs, CIDRs, hostnames, Ref IDs, telemetry |
| **White (7 / 15)** | `#D0D9E2` | `#FFFFFF` | Standard & emphasized terminal output |

---

## Ready-to-Use Emulator & TUI Presets

| Tool | Config File | Installation |
| :--- | :--- | :--- |
| **Ghostty** | [sigaint-obsidian.ghostty](../cli/themes/sigaint-obsidian.ghostty) | Copy to `~/.config/ghostty/themes/sigaint-obsidian` → `theme = sigaint-obsidian` |
| **Alacritty** | [sigaint-obsidian.alacritty.toml](../cli/themes/sigaint-obsidian.alacritty.toml) | Add to `[general] import = [...]` in `alacritty.toml` |
| **Kitty** | [sigaint-obsidian.kitty.conf](../cli/themes/sigaint-obsidian.kitty.conf) | Add `include sigaint-obsidian.kitty.conf` to `kitty.conf` |
| **WezTerm** | [sigaint-obsidian.wezterm.lua](../cli/themes/sigaint-obsidian.wezterm.lua) | `config.colors = require("sigaint-obsidian.wezterm")` |
| **Tmux** | [sigaint-obsidian.tmux.conf](../cli/themes/sigaint-obsidian.tmux.conf) | `source-file /path/to/sigaint-obsidian.tmux.conf` |
| **Go (Lipgloss)** | [sigaint-tui-tokens.go](../cli/themes/sigaint-tui-tokens.go) | Import adaptive Light/Dark hex pairs in Go TUI apps |
| **Python (Rich)** | [sigaint_rich_theme.py](../cli/themes/sigaint_rich_theme.py) | Pass `SIGAINT_RICH_THEME` to `rich.console.Console(theme=...)` |

---

## CLI Output Conventions

1. **Respect `NO_COLOR`** (https://no-color.org/) and non-TTY pipes (`isatty`).
2. **Use consistent log-level ink**: `INFO` Arctic Blue (`#58A6FF`), `WARN` Amber (`#E3B341`), `ERROR` Crimson (`#F85149`), `OK` Emerald (`#3FB950`), IPs/CIDRs/IDs Ice Cyan (`#22D3EE`).
3. **Avoid heavy ASCII art banners** in production CLI output; prefer crisp single-line kickers (`SIGAINT · fleet-sync v3.0.0`).
