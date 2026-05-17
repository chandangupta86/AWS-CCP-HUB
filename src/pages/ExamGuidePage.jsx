import { useState } from "react";
import { M } from "../theme/tokens";
import { DOMAINS } from "../data/examGuideData";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import MDTabs from "../components/MDTabs";

export default function ExamGuidePage() {
  const [activeD, setActiveD] = useState(0);
  const d = DOMAINS[activeD];

  return (
    <div>
      <PageHeader chip="Official Guide" title="Exam Guide" sub="Domain-by-domain breakdown of all CLF-C02 task statements." />
      <MDTabs tabs={DOMAINS.map(dm => `${dm.pct}% — ${dm.name.split(":")[0]}`)} active={activeD} onChange={setActiveD} />
      <div className="anim-in anim-in-2">
        <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 20px", background: M.surface2, borderRadius: 12, marginBottom: 20, border: `1px solid ${M.outline}` }}>
          <div style={{ fontSize: 40, fontWeight: 700, color: M.primary, letterSpacing: "-2px", fontFamily: "Roboto, sans-serif" }}>{d.pct}%</div>
          <div>
            <div className="md-title-m">{d.name}</div>
            <div className="md-body-s" style={{ color: M.secondary, marginTop: 2 }}>{d.tasks.length} task statements · {d.pct}% of scored content</div>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 12 }}>
          {d.tasks.map((t, ti) => (
            <Card key={ti} variant="outlined" style={{ padding: "20px" }}>
              <div className="md-title-s" style={{ marginBottom: 14, paddingBottom: 10, borderBottom: `1px solid ${M.outline}` }}>{t.title}</div>
              {t.items.map((it, ii) => (
                <div key={ii} style={{ display: "flex", gap: 10, fontSize: 12.5, color: M.secondary, padding: "4px 0", alignItems: "flex-start", lineHeight: 1.55 }}>
                  <span style={{ color: M.tertiary, marginTop: 2, flexShrink: 0 }}>›</span>{it}
                </div>
              ))}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
