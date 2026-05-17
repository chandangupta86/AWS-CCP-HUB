import { M } from "../theme/tokens";
import { AT_A_GLANCE } from "../data/examData";
import { DOMAINS } from "../data/examGuideData";
import Chip from "../components/Chip";
import Card from "../components/Card";
import Btn from "../components/Btn";
import StatCard from "../components/StatCard";
import LinearProgress from "../components/LinearProgress";
import DataRow from "../components/DataRow";

const QUICK_LINKS = [
  { id: "exam-details", icon: "📋", title: "Exam Details", sub: "Format, scoring, registration" },
  { id: "exam-guide", icon: "📖", title: "Exam Guide", sub: "Domain task statements" },
  { id: "cheat-sheet", icon: "⚡", title: "Cheat Sheet", sub: "All services at a glance" },
  { id: "practice", icon: "🎯", title: "Practice Quiz", sub: "20 exam-style questions" },
  { id: "exam-tips", icon: "💡", title: "Exam Tips", sub: "Strategy & common traps" },
  { id: "timeline", icon: "📅", title: "Study Plan", sub: "3-week structured timeline" },
];

export default function HomePage({ navigate }) {
  return (
    <div>
      <div style={{ padding: "56px 0 40px", borderBottom: `1px solid ${M.outline}` }} className="anim-in anim-in-1">
        <Chip filled>CLF-C02 · 2025</Chip>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 700, lineHeight: 1.15, marginTop: 16, letterSpacing: "-0.5px", color: M.onBg }}>
          Pass the AWS Cloud<br />Practitioner Exam
        </h1>
        <p className="md-body-l" style={{ marginTop: 16, color: M.secondary, maxWidth: 480 }}>
          Cheat sheets, domain guides, 20 practice questions, exam tips, and a 3-week study plan — all in one place.
        </p>
        <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
          <Btn variant="filled" size="l" onClick={() => navigate("practice")} icon="🎯">Start Practice Quiz</Btn>
          <Btn variant="outlined" size="l" onClick={() => navigate("cheat-sheet")} icon="⚡">View Cheat Sheet</Btn>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 12, padding: "32px 0" }} className="anim-in anim-in-2">
        <StatCard value="700+" label="Passing score" sub="out of 1,000" />
        <StatCard value="65" label="Total questions" sub="50 scored · 15 unscored" />
        <StatCard value="90" label="Minutes" sub="exam duration" />
        <StatCard value="34%" label="Largest domain" sub="Technology & Services" />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16, marginBottom: 32 }} className="anim-in anim-in-3">
        <Card variant="outlined" style={{ padding: "24px" }}>
          <div className="md-label-m" style={{ color: M.tertiary, textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 20 }}>Domain weights</div>
          {DOMAINS.map((d, i) => (
            <LinearProgress key={i} label={d.name.split(":")[1]?.trim() ?? d.name} sublabel={`${d.pct}%`} value={d.pct * 100 / 34} />
          ))}
          <div style={{ marginTop: 8, padding: "10px 12px", background: M.surface2, borderRadius: 8, fontSize: 12, color: M.secondary }}>
            ℹ Compensatory scoring — pass the overall exam, not each domain individually.
          </div>
        </Card>
        <Card variant="outlined" style={{ padding: "24px" }}>
          <div className="md-label-m" style={{ color: M.tertiary, textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 16 }}>At a glance</div>
          {AT_A_GLANCE.map(([k, v], i, a) => <DataRow key={k} label={k} value={v} last={i === a.length - 1} />)}
        </Card>
      </div>

      <div className="anim-in anim-in-4">
        <div className="md-label-m" style={{ color: M.tertiary, textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 16 }}>Explore</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
          {QUICK_LINKS.map(l => (
            <Card key={l.id} variant="outlined" hoverable onClick={() => navigate(l.id)} style={{ padding: "20px" }}>
              <span style={{ fontSize: 24 }}>{l.icon}</span>
              <div className="md-title-s" style={{ marginTop: 12, color: M.onSurface }}>{l.title}</div>
              <div className="md-body-s" style={{ color: M.secondary, marginTop: 4 }}>{l.sub}</div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
