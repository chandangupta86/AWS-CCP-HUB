import { useState } from "react";
import { M } from "../theme/tokens";
import { WEEKS, READINESS_CHECKS, EXAM_DATE_TIPS } from "../data/studyPlanData";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";

export default function TimelinePage() {
  const [examDate, setExamDate] = useState("");
  const daysLeft = examDate ? Math.ceil((new Date(examDate) - new Date()) / 86400000) : null;

  return (
    <div>
      <PageHeader chip="3-Week Plan" title="Study Timeline" sub="A structured day-by-day plan to go from zero to AWS certified." />
      <Card variant="outlined" style={{ padding: "24px", marginBottom: 24 }} className="anim-in anim-in-2">
        <div className="md-title-m" style={{ marginBottom: 16 }}>Set your exam date</div>
        <div style={{ display: "flex", gap: 16, alignItems: "flex-end", flexWrap: "wrap" }}>
          <div>
            <div className="md-label-m" style={{ color: M.secondary, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.5px" }}>Target date</div>
            <input type="date" value={examDate} onChange={e => setExamDate(e.target.value)} style={{
              background: M.bg, border: `1px solid ${M.outlineStrong}`, borderRadius: 4,
              color: M.onSurface, padding: "10px 14px", fontSize: 14, outline: "none",
              fontFamily: "Roboto, sans-serif", cursor: "pointer",
            }} />
          </div>
          {daysLeft !== null && (
            <div style={{ padding: "10px 20px", background: daysLeft > 7 ? M.successBg : M.warningBg, borderRadius: 8, border: `1px solid ${daysLeft > 7 ? "#A5D6A7" : "#FFCC80"}` }}>
              <span style={{ fontSize: 28, fontWeight: 700, color: M.primary, fontFamily: "Roboto, sans-serif" }}>{daysLeft}</span>
              <span className="md-body-m" style={{ color: M.secondary, marginLeft: 8 }}>days remaining</span>
            </div>
          )}
        </div>
        <div style={{ marginTop: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
          {EXAM_DATE_TIPS.map(([k, v]) => (
            <div key={k} style={{ fontSize: 12, color: M.secondary, padding: "6px 12px", background: M.surface2, borderRadius: 6, border: `1px solid ${M.outline}` }}>
              <strong style={{ color: M.onSurface }}>{k}</strong> — {v}
            </div>
          ))}
        </div>
      </Card>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {WEEKS.map((w, wi) => (
          <Card key={wi} variant="outlined" style={{ overflow: "hidden" }} className={`anim-in anim-in-${wi + 2}`}>
            <div style={{ padding: "16px 20px", background: M.surface2, borderBottom: `1px solid ${M.outline}`, display: "flex", gap: 16, alignItems: "center" }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: M.primary, color: M.onPrimary, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15, flexShrink: 0, fontFamily: "Roboto, sans-serif" }}>{wi + 1}</div>
              <div>
                <div className="md-title-m">{w.label} — {w.title}</div>
                <div className="md-body-s" style={{ color: M.secondary, marginTop: 2 }}>Focus: {w.focus}</div>
              </div>
            </div>
            <div style={{ padding: "16px 20px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 8, marginBottom: 16 }}>
                {w.days.map((d, di) => (
                  <div key={di} style={{ display: "flex", gap: 12, padding: "10px 12px", background: M.surface2, borderRadius: 8 }}>
                    <div className="md-label-s" style={{ color: M.primary, minWidth: 64, paddingTop: 1, flexShrink: 0, textTransform: "uppercase", letterSpacing: "0.3px" }}>{d.day}</div>
                    <div className="md-body-s" style={{ color: M.secondary, lineHeight: 1.55 }}>{d.task}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding: "10px 14px", background: M.bg, borderRadius: 8, border: `1px solid ${M.outline}` }}>
                <div className="md-label-s" style={{ color: M.tertiary, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 8 }}>Resources this week</div>
                {w.resources.map(r => (
                  <div key={r} style={{ fontSize: 12.5, color: M.secondary, padding: "2px 0", display: "flex", gap: 8 }}>
                    <span style={{ color: M.primary }}>›</span>{r}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card variant="outlined" style={{ padding: "24px", marginTop: 12 }} className="anim-in anim-in-4">
        <div className="md-title-m" style={{ marginBottom: 16 }}>Weekly readiness checklist</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          {READINESS_CHECKS.map(wc => (
            <div key={wc.week}>
              <div className="md-label-m" style={{ color: M.secondary, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.5px" }}>{wc.week}</div>
              {wc.checks.map(c => (
                <div key={c} style={{ display: "flex", gap: 8, fontSize: 13, color: M.secondary, padding: "4px 0" }}>
                  <span style={{ color: M.outlineStrong, flexShrink: 0 }}>☐</span>{c}
                </div>
              ))}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
