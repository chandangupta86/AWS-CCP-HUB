import { M } from "../theme/tokens";
import { TIP_GROUPS, EXAM_DAY_TIPS } from "../data/examTipsData";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";

export default function ExamTipsPage() {
  return (
    <div>
      <PageHeader chip="Strategy" title="Exam Tips" sub="Proven strategies, keyword patterns, and traps to avoid on exam day." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
        {TIP_GROUPS.map((g, gi) => (
          <div key={gi} className={`anim-in anim-in-${gi + 1}`}>
            <div className="md-label-m" style={{ textTransform: "uppercase", letterSpacing: "0.8px", color: M.tertiary, marginBottom: 12 }}>{g.title}</div>
            {g.tips.map((t, ti) => (
              <Card key={ti} variant="outlined" style={{ padding: "16px", marginBottom: 10 }}>
                <div className="md-title-s" style={{ marginBottom: 6 }}>{t.title}</div>
                <div className="md-body-s" style={{ color: M.secondary, lineHeight: 1.65 }}>{t.body}</div>
              </Card>
            ))}
          </div>
        ))}
      </div>
      <Card variant="filled" style={{ padding: "20px 24px", marginTop: 24 }} className="anim-in anim-in-4">
        <div className="md-title-m" style={{ marginBottom: 16 }}>On exam day</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 6 }}>
          {EXAM_DAY_TIPS.map(tip => (
            <div key={tip} style={{ display: "flex", gap: 8, fontSize: 13, color: M.secondary, alignItems: "flex-start", padding: "4px 0" }}>
              <span style={{ color: M.primary, fontWeight: 500, flexShrink: 0 }}>›</span>{tip}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
