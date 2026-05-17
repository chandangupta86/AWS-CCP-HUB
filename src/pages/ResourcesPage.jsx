import { M } from "../theme/tokens";
import { RESOURCE_GROUPS } from "../data/resourcesData";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";

export default function ResourcesPage() {
  return (
    <div>
      <PageHeader chip="Links" title="Resources" sub="All the tools, courses, and reading material you need to pass." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
        {RESOURCE_GROUPS.map((g, gi) => (
          <div key={gi} className={`anim-in anim-in-${gi + 1}`}>
            <div className="md-label-m" style={{ textTransform: "uppercase", letterSpacing: "0.8px", color: M.tertiary, marginBottom: 12 }}>{g.title}</div>
            {g.items.map(item => (
              <Card key={item.name} variant="outlined" hoverable onClick={() => window.open(item.url, "_blank")} style={{ padding: "14px 16px", marginBottom: 8, cursor: "pointer" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                  <div>
                    <div className="md-label-l" style={{ color: M.onSurface, marginBottom: 3 }}>{item.name}</div>
                    <div className="md-body-s" style={{ color: M.secondary, lineHeight: 1.55 }}>{item.desc}</div>
                  </div>
                  <span style={{ color: M.tertiary, fontSize: 16, flexShrink: 0, marginTop: 2 }}>↗</span>
                </div>
              </Card>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
