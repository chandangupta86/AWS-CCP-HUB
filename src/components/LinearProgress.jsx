import { M } from "../theme/tokens";

export default function LinearProgress({ value, label, sublabel }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span className="md-body-m" style={{ color: M.onSurface }}>{label}</span>
        <span className="md-label-m" style={{ color: M.secondary }}>{sublabel}</span>
      </div>
      <div style={{ height: 4, background: M.surface3, borderRadius: 2, overflow: "hidden" }}>
        <div style={{ width: `${value}%`, height: "100%", background: M.primary, borderRadius: 2, transition: "width 0.8s ease" }} />
      </div>
    </div>
  );
}
