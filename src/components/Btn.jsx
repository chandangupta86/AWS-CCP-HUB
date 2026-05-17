import { M } from "../theme/tokens";

export default function Btn({ children, variant = "filled", onClick, size = "m", icon, full }) {
  const pad = size === "s" ? "6px 16px" : size === "l" ? "14px 32px" : "10px 24px";
  const fs = size === "s" ? 13 : size === "l" ? 15 : 14;
  const variants = {
    filled: { background: M.primary, color: M.onPrimary, border: "none" },
    outlined: { background: "transparent", color: M.primary, border: `1px solid ${M.outlineStrong}` },
    text: { background: "transparent", color: M.primary, border: "none" },
    tonal: { background: M.surface3, color: M.primary, border: "none" },
  };
  return (
    <button className="md-ripple" onClick={onClick} style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: pad, borderRadius: 100, fontSize: fs, fontWeight: 500,
      letterSpacing: "0.1px", cursor: "pointer", fontFamily: "Roboto, sans-serif",
      transition: "all 0.15s", width: full ? "100%" : undefined,
      justifyContent: "center", ...variants[variant],
    }}>
      {icon && <span style={{ fontSize: fs + 2 }}>{icon}</span>}
      {children}
    </button>
  );
}
