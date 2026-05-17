import { useState } from "react";

export function useQuiz(questions) {
  const [answers, setAnswers] = useState({});
  const [multiSel, setMultiSel] = useState({});
  const [showResult, setShowResult] = useState(false);

  const selectOpt = (qi, oi) => {
    const q = questions[qi];
    if (answers[qi] !== undefined) return;
    if (q.multi) {
      const sel = [...(multiSel[qi] || [])];
      const idx = sel.indexOf(oi);
      if (idx === -1) { if (sel.length < 2) sel.push(oi); } else sel.splice(idx, 1);
      setMultiSel(prev => ({ ...prev, [qi]: sel }));
      if (sel.length === 2) setAnswers(prev => ({ ...prev, [qi]: sel }));
    } else {
      setAnswers(prev => ({ ...prev, [qi]: oi }));
    }
  };

  const isCorrect = (qi) => {
    const q = questions[qi];
    const ans = answers[qi];
    if (ans === undefined) return false;
    if (q.multi) return JSON.stringify([...ans].sort()) === JSON.stringify([...q.answer].sort());
    return ans === q.answer;
  };

  const reset = () => {
    setAnswers({});
    setMultiSel({});
    setShowResult(false);
  };

  const done = Object.keys(answers).length;
  const correctCount = questions.filter((_, i) => isCorrect(i)).length;

  return { answers, multiSel, showResult, setShowResult, done, correctCount, isCorrect, selectOpt, reset };
}
