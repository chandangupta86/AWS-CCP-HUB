import { M } from "../theme/tokens";
import { EXAM_FACTS, OUT_OF_SCOPE_TASKS, REGISTRATION_STEPS } from "../data/examData";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import DataRow from "../components/DataRow";
import ListItem from "../components/ListItem";

export default function ExamDetailsPage() {
  return (
    <div>
      <PageHeader chip="CLF-C02" title="Exam Details" sub="Everything you need to know before booking your exam." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
        <div className="anim-in anim-in-2">
          <Card variant="outlined" style={{ padding: "24px" }}>
            <div className="md-title-m" style={{ marginBottom: 16 }}>Key facts</div>
            {EXAM_FACTS.map(([k, v], i, a) => <DataRow key={k} label={k} value={v} last={i === a.length - 1} />)}
          </Card>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }} className="anim-in anim-in-3">
          <Card variant="outlined" style={{ padding: "24px" }}>
            <div className="md-title-m" style={{ marginBottom: 16 }}>Question format</div>
            <div style={{ marginBottom: 16 }}>
              <div className="md-label-l" style={{ marginBottom: 6 }}>Multiple choice</div>
              <div className="md-body-m" style={{ color: M.secondary }}>One correct answer, three distractors. Distractors are plausible — designed to catch partial knowledge.</div>
            </div>
            <div className="md-divider" style={{ marginBottom: 16 }} />
            <div>
              <div className="md-label-l" style={{ marginBottom: 6 }}>Multiple response</div>
              <div className="md-body-m" style={{ color: M.secondary }}>Two or more correct answers from 5+ options. The question tells you how many to select. No partial credit — all correct must be chosen.</div>
            </div>
          </Card>
          <Card variant="outlined" style={{ padding: "20px", background: M.warningBg, borderColor: "#FFE0B2" }}>
            <div className="md-label-l" style={{ color: M.warningOn, marginBottom: 8 }}>⚠ Unscored questions</div>
            <div className="md-body-m" style={{ color: M.warningOn }}>15 of 65 questions are unscored pilot questions. You cannot identify them. Only 50 questions affect your score — treat all 65 equally.</div>
          </Card>
          <Card variant="outlined" style={{ padding: "24px" }}>
            <div className="md-title-m" style={{ marginBottom: 12 }}>Out-of-scope job tasks</div>
            {OUT_OF_SCOPE_TASKS.map((t, i, a) => (
              <ListItem key={t} icon="✕" primary={t} divider={i < a.length - 1} />
            ))}
            <div style={{ marginTop: 12, padding: "10px 12px", background: M.surface2, borderRadius: 8 }}>
              <div className="md-body-s" style={{ color: M.secondary }}>This exam tests knowledge and recognition, not implementation. When a question seems overly technical, look for the simpler conceptual answer.</div>
            </div>
          </Card>
          <Card variant="outlined" style={{ padding: "24px" }}>
            <div className="md-title-m" style={{ marginBottom: 12 }}>Registration steps</div>
            {REGISTRATION_STEPS.map((s, i, a) => (
              <ListItem key={s} icon={`${i + 1}`} primary={s} divider={i < a.length - 1} />
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
