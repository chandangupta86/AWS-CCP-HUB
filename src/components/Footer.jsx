import { M } from "../theme/tokens";

export default function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${M.outline}`, padding: "20px", background: M.surface }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
        <span className="md-body-s" style={{ color: M.tertiary }}>AWS CCP Study Hub · Based on CLF-C02 official exam guide · Not affiliated with Amazon Web Services, Inc.</span>
        <span className="md-body-s" style={{ color: M.tertiary }}>Good luck on your exam ✓</span>
      </div>
    </footer>
  );
}
