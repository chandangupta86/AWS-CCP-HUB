import { M } from "../theme/tokens";
import { QUESTIONS } from "../data/quizData";
import { useQuiz } from "../hooks/useQuiz";
import PageHeader from "../components/PageHeader";
import Card from "../components/Card";
import Btn from "../components/Btn";

function QuizResults({ questions, correctCount, isCorrect, scaledScore, reset }) {
  const pass = scaledScore >= 700;
  const domains = {};
  questions.forEach((q, i) => {
    if (!domains[q.domain]) domains[q.domain] = { t: 0, c: 0 };
    domains[q.domain].t++;
    if (isCorrect(i)) domains[q.domain].c++;
  });

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "40px 0", textAlign: "center" }}>
      <div style={{ width: 80, height: 80, borderRadius: "50%", background: pass ? M.successBg : M.warningBg, border: `2px solid ${pass ? M.successOn : M.warningOn}`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: 36 }}>{pass ? "✓" : "○"}</div>
      <h2 className="md-headline-m" style={{ color: M.onBg }}>{correctCount} / 20 correct</h2>
      <div style={{ fontSize: 48, fontWeight: 700, letterSpacing: "-2px", color: M.primary, margin: "12px 0", fontFamily: "Roboto, sans-serif" }}>~{scaledScore}</div>
      <div style={{ padding: "10px 20px", borderRadius: 100, display: "inline-block", background: pass ? M.successBg : M.warningBg, color: pass ? M.successOn : M.warningOn, fontSize: 13, fontWeight: 500, marginBottom: 32, border: `1px solid ${pass ? "#A5D6A7" : "#FFCC80"}` }}>
        {pass ? "Above the 700 pass threshold — great work!" : "Keep studying — review weak domains below"}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 10, marginBottom: 32 }}>
        {Object.entries(domains).map(([d, v]) => (
          <Card key={d} variant="outlined" style={{ padding: "14px 10px", textAlign: "center" }}>
            <div className="md-body-s" style={{ color: M.secondary, marginBottom: 4 }}>{d}</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: v.c / v.t >= 0.7 ? M.successOn : M.errorOn, fontFamily: "Roboto, sans-serif" }}>{v.c}/{v.t}</div>
          </Card>
        ))}
      </div>
      <Btn variant="filled" size="l" onClick={reset}>Try Again</Btn>
    </div>
  );
}

export default function PracticePage() {
  const { answers, multiSel, showResult, setShowResult, done, correctCount, isCorrect, selectOpt, reset } = useQuiz(QUESTIONS);
  const scaledScore = Math.round(100 + (correctCount / 20) * 900);

  if (showResult) {
    return <QuizResults questions={QUESTIONS} correctCount={correctCount} isCorrect={isCorrect} scaledScore={scaledScore} reset={reset} />;
  }

  return (
    <div>
      <PageHeader chip="20 Questions" title="Practice Quiz" sub="Select an answer to see instant feedback and a full explanation." />
      <div style={{ padding: "14px 16px", background: M.surface2, borderRadius: 12, marginBottom: 24, border: `1px solid ${M.outline}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span className="md-label-m" style={{ color: M.secondary }}>Progress</span>
          <span className="md-label-m" style={{ color: M.secondary }}>{done} / 20 {done > 0 && `· ${correctCount} correct`}</span>
        </div>
        <div style={{ height: 4, background: M.outline, borderRadius: 2 }}>
          <div style={{ width: `${done / 20 * 100}%`, height: "100%", background: M.primary, borderRadius: 2, transition: "width 0.4s" }} />
        </div>
        {done === 20 && <div style={{ marginTop: 12, textAlign: "right" }}><Btn variant="filled" size="s" onClick={() => setShowResult(true)}>View Results →</Btn></div>}
      </div>

      {QUESTIONS.map((q, qi) => {
        const ans = answers[qi];
        const sel = multiSel[qi] || [];
        const isAns = ans !== undefined;
        const correct2 = isCorrect(qi);
        return (
          <Card key={qi} variant="outlined" style={{ marginBottom: 12, overflow: "hidden" }}>
            <div style={{ padding: "12px 20px", background: M.surface2, borderBottom: `1px solid ${M.outline}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span className="md-label-s" style={{ background: M.primary, color: M.onPrimary, padding: "2px 8px", borderRadius: 4 }}>Q{qi + 1}</span>
                <span className="md-label-s" style={{ color: M.tertiary, textTransform: "uppercase" }}>{q.domain}</span>
                {q.multi && <span className="md-label-s" style={{ color: M.secondary, background: M.surface3, padding: "2px 8px", borderRadius: 4 }}>Select 2</span>}
              </div>
              {isAns && <span className="md-label-m" style={{ color: correct2 ? M.successOn : M.errorOn }}>{correct2 ? "✓ Correct" : "✗ Incorrect"}</span>}
            </div>
            <div style={{ padding: "16px 20px" }}>
              <div className="md-body-m" style={{ fontWeight: 500, marginBottom: 16, lineHeight: 1.6 }}>{q.q}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {q.opts.map((o, oi) => {
                  const isCorrectOpt = q.multi ? q.answer.includes(oi) : oi === q.answer;
                  const isSelected = q.multi ? sel.includes(oi) : ans === oi;
                  let bg = M.bg, border = M.outline, color = M.onSurface, leftBorder = "none";
                  if (isAns) {
                    if (isCorrectOpt) { bg = M.successBg; border = "#A5D6A7"; color = M.successOn; leftBorder = `3px solid ${M.successOn}`; }
                    else if (isSelected && !isCorrectOpt) { bg = M.errorBg; border = "#EF9A9A"; color = M.errorOn; leftBorder = `3px solid ${M.errorOn}`; }
                  } else if (isSelected) { bg = M.surface2; border = M.primary; leftBorder = `3px solid ${M.primary}`; }
                  return (
                    <div key={oi} onClick={() => !isAns && selectOpt(qi, oi)} style={{
                      display: "flex", gap: 12, alignItems: "flex-start", padding: "10px 14px",
                      borderRadius: 8, border: `1px solid ${border}`, borderLeft: leftBorder || `1px solid ${border}`,
                      background: bg, color, cursor: isAns ? "default" : "pointer",
                      fontSize: 13.5, transition: "all 0.15s", lineHeight: 1.5,
                    }}>
                      <span style={{ fontWeight: 600, minWidth: 20, fontFamily: "Roboto Mono, monospace", fontSize: 12, flexShrink: 0 }}>{String.fromCharCode(65 + oi)}</span>{o}
                    </div>
                  );
                })}
              </div>
              {isAns && (
                <div style={{ marginTop: 14, padding: "12px 14px", borderRadius: 8, background: M.infoBg, border: `1px solid #90CAF9`, fontSize: 13, color: M.infoOn, lineHeight: 1.65 }}>
                  <span style={{ fontWeight: 600 }}>Explanation: </span>{q.exp}
                </div>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
