import { M } from "../theme/tokens";

export default function ListItem({ icon, primary, divider = true }) {
  return (
    <>
      <div style={{ display: "flex", gap: 16, alignItems: "flex-start", padding: "10px 0", minHeight: 44 }}>
        {icon && <span style={{ fontSize: 14, marginTop: 2, minWidth: 20, textAlign: "center", color: M.secondary }}>{icon}</span>}
        <div className="md-body-m" style={{ color: M.onSurface, flex: 1 }}>{primary}</div>
      </div>
      {divider && <div className="md-divider" />}
    </>
  );
}
