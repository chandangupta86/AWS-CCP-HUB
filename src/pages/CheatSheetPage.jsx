import { useState } from "react";
import { M } from "../theme/tokens";
import { CHEAT_SHEET_TABS } from "../data/cheatSheetData";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import MDTabs from "../components/MDTabs";

export default function CheatSheetPage() {
  const [tab, setTab] = useState(0);
  const t = CHEAT_SHEET_TABS[tab];

  return (
    <div>
      <PageHeader chip="Quick Reference" title="Cheat Sheet" sub="All key services and facts grouped by category." />
      <MDTabs tabs={CHEAT_SHEET_TABS.map(tb => tb.label)} active={tab} onChange={setTab} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 12 }} className="anim-in anim-in-2">
        {t.sections.map((sec, si) => (
          <Card key={si} variant="outlined" style={{ padding: "20px" }}>
            <div className="md-label-m" style={{ textTransform: "uppercase", letterSpacing: "0.8px", color: M.secondary, marginBottom: 14, paddingBottom: 10, borderBottom: `1px solid ${M.outline}` }}>{sec.title}</div>
            {sec.items.map(([k, v], ii) => (
              <div key={ii} style={{ marginBottom: 10 }}>
                <div className="md-label-l" style={{ color: M.onSurface }}>{k}</div>
                <div className="md-body-s" style={{ color: M.secondary, marginTop: 2, lineHeight: 1.6 }}>{v}</div>
              </div>
            ))}
          </Card>
        ))}
      </div>
    </div>
  );
}
