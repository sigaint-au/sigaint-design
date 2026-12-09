"""Sigaint Design System v3.0 — Python Rich CLI Theme (Arctic Blue & Obsidian).

Usage:
    from rich.console import Console
    from sigaint_rich_theme import SIGAINT_RICH_THEME

    console = Console(theme=SIGAINT_RICH_THEME)
    console.print("[sigaint.kicker]SIGAINT FLEET[/] [sigaint.success]3/3 nodes healthy[/]")
"""

from rich.theme import Theme

SIGAINT_PALETTE = {
    "bg_default": "#0B0F14",
    "bg_muted": "#131920",
    "border": "#27313E",
    "fg_default": "#E6EDF3",
    "fg_muted": "#8B9BB0",
    "accent": "#58A6FF",
    "accent_emphasis": "#1765D8",
    "signal": "#22D3EE",
    "success": "#3FB950",
    "attention": "#E3B341",
    "danger": "#F85149",
    "done": "#A371F7",
}

SIGAINT_RICH_THEME = Theme(
    {
        "sigaint.heading": "bold #E6EDF3",
        "sigaint.kicker": "bold #22D3EE",
        "sigaint.muted": "#8B9BB0",
        "sigaint.accent": "#58A6FF",
        "sigaint.signal": "#22D3EE",
        "sigaint.success": "bold #3FB950",
        "sigaint.attention": "bold #E3B341",
        "sigaint.danger": "bold #F85149",
        "sigaint.done": "#A371F7",
        "sigaint.code": "#79C0FF on #070A0E",
        "repr.ipv4": "#22D3EE",
        "repr.ipv6": "#22D3EE",
        "repr.url": "underline #58A6FF",
        "logging.level.info": "#58A6FF",
        "logging.level.warning": "bold #E3B341",
        "logging.level.error": "bold #F85149",
        "logging.level.debug": "#8B9BB0",
    }
)
