import { M } from "../theme/tokens";

export default function DataRow({ label, value, last }) {
  return (
    <>
      <div style={{ display: "flex", gap: 16, padding: "12px 0", alignItems: "flex-start" }}>
        <div className="md-label-m" style={{ color: M.tertiary, minWidth: 160, flexShrink: 0, textTransform: "uppercase", letterSpacing: "0.8px" }}>{label}</div>
        <div className="md-body-m" style={{ color: M.onSurface, fontWeight: 500 }}>{value}</div>
      </div>
      {!last && <div className="md-divider" />}
    </>
  );
}
