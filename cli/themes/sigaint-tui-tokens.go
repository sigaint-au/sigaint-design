// Package sigainttui provides canonical Sigaint v3.0 Arctic Blue & Obsidian
// color tokens for Go CLI / TUI applications (compatible with Charm Lipgloss).
package sigainttui

// Palette defines adaptive hex pairs for Light and Dark (Obsidian) terminals.
type AdaptiveHex struct {
	Light string
	Dark  string
}

var (
	BgDefault   = AdaptiveHex{Light: "#FFFFFF", Dark: "#0B0F14"}
	BgMuted     = AdaptiveHex{Light: "#F6F8FA", Dark: "#131920"}
	BgInset     = AdaptiveHex{Light: "#EAEFF4", Dark: "#070A0E"}
	Border      = AdaptiveHex{Light: "#D0D9E2", Dark: "#27313E"}
	FgDefault   = AdaptiveHex{Light: "#0D131A", Dark: "#E6EDF3"}
	FgMuted     = AdaptiveHex{Light: "#526071", Dark: "#8B9BB0"}
	Accent      = AdaptiveHex{Light: "#0B63CE", Dark: "#58A6FF"}
	AccentFill  = AdaptiveHex{Light: "#0B63CE", Dark: "#1765D8"}
	SignalCyan  = AdaptiveHex{Light: "#0E7490", Dark: "#22D3EE"}
	Success     = AdaptiveHex{Light: "#157347", Dark: "#3FB950"}
	Attention   = AdaptiveHex{Light: "#9A5B00", Dark: "#E3B341"}
	Danger      = AdaptiveHex{Light: "#C81E32", Dark: "#F85149"}
	Done        = AdaptiveHex{Light: "#6D42C7", Dark: "#A371F7"}
)
