-- Sigaint Obsidian (Arctic Blue & Obsidian) — WezTerm Color Scheme
-- Usage in ~/.wezterm.lua:
--   config.colors = require("sigaint-obsidian.wezterm")

return {
  foreground = "#E6EDF3",
  background = "#0B0F14",
  cursor_bg = "#3B9EFF",
  cursor_fg = "#0B0F14",
  cursor_border = "#3B9EFF",
  selection_fg = "#E6EDF3",
  selection_bg = "#1A3A5C",
  split = "#27313E",
  ansi = {
    "#131920",
    "#F85149",
    "#3FB950",
    "#E3B341",
    "#58A6FF",
    "#A371F7",
    "#22D3EE",
    "#D0D9E2",
  },
  brights = {
    "#6B7E96",
    "#FF7B72",
    "#56D364",
    "#F0C65A",
    "#79C0FF",
    "#BC8CFF",
    "#67E8F9",
    "#FFFFFF",
  },
  tab_bar = {
    background = "#070A0E",
    active_tab = { bg_color = "#1765D8", fg_color = "#FFFFFF" },
    inactive_tab = { bg_color = "#131920", fg_color = "#8B9BB0" },
    inactive_tab_hover = { bg_color = "#1C242E", fg_color = "#E6EDF3" },
  },
}
