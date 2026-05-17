import { M } from "../theme/tokens";

export default function MDTabs({ tabs, active, onChange }) {
  return (
    <div style={{ display: "flex", borderBottom: `1px solid ${M.outline}`, marginBottom: 24, overflowX: "auto" }}>
      {tabs.map((t, i) => (
        <button key={i} onClick={() => onChange(i)} style={{
          padding: "12px 20px", background: "none", border: "none",
          borderBottom: active === i ? `2px solid ${M.primary}` : "2px solid transparent",
          color: active === i ? M.primary : M.secondary,
          fontWeight: active === i ? 500 : 400, fontSize: 14,
          cursor: "pointer", whiteSpace: "nowrap", fontFamily: "Roboto, sans-serif",
          letterSpacing: "0.1px", transition: "all 0.2s", marginBottom: -1,
        }}>{t}</button>
      ))}
    </div>
  );
}
