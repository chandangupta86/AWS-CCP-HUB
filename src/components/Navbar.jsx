import { M } from "../theme/tokens";

const NAV_ITEMS = [
  { id: "exam-details", label: "Exam Details" },
  { id: "exam-guide", label: "Exam Guide" },
  { id: "cheat-sheet", label: "Cheat Sheet" },
  { id: "practice", label: "Practice" },
  { id: "exam-tips", label: "Exam Tips" },
  { id: "timeline", label: "Study Plan" },
  { id: "resources", label: "Resources" },
];

export default function Navbar({ page, navigate }) {
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 200, background: M.bg, borderBottom: `1px solid ${M.outline}`, boxShadow: M.elev1 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
        <div onClick={() => navigate("home")} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", userSelect: "none", flexShrink: 0 }}>
          <div style={{ width: 32, height: 32, background: M.primary, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: M.onPrimary, fontSize: 11, fontWeight: 700, fontFamily: "Roboto, sans-serif", letterSpacing: "-0.5px" }}>CCP</span>
          </div>
          <span className="md-title-m" style={{ color: M.onBg }}>AWS Study Hub</span>
        </div>
        <nav style={{ display: "flex", gap: 2, alignItems: "center", overflowX: "auto" }}>
          {NAV_ITEMS.map(n => (
            <button key={n.id} onClick={() => navigate(n.id)} style={{
              padding: "8px 12px", background: page === n.id ? M.surface2 : "transparent",
              color: page === n.id ? M.primary : M.secondary,
              border: "none", borderRadius: 100,
              fontSize: 13.5, fontWeight: page === n.id ? 500 : 400,
              cursor: "pointer", fontFamily: "Roboto, sans-serif",
              letterSpacing: "0.1px", transition: "all 0.15s", whiteSpace: "nowrap",
            }}>{n.label}</button>
          ))}
        </nav>
      </div>
    </header>
  );
}
