import { M } from "../theme/tokens";
import Card from "./Card";

export default function StatCard({ value, label, sub }) {
  return (
    <Card variant="outlined" style={{ padding: "20px 16px", textAlign: "center" }}>
      <div style={{ fontSize: 34, fontWeight: 700, color: M.primary, letterSpacing: "-1px", fontFamily: "Roboto, sans-serif" }}>{value}</div>
      <div className="md-label-l" style={{ color: M.onSurface, marginTop: 4 }}>{label}</div>
      <div className="md-body-s" style={{ color: M.tertiary, marginTop: 2 }}>{sub}</div>
    </Card>
  );
}
