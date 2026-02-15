import { useState, useCallback } from "react";
import JungleLayout from "./components/JungleLayout";

const generateProblem = () => {
  const start = Math.floor(Math.random() * 16) + 1;
  const seq = Array.from({ length: 5 }, (_, i) => start + i);
  const gapIdx = Math.floor(Math.random() * 3) + 1;
  const answer = seq[gapIdx];
  const display = seq.map((n, i) => (i === gapIdx ? -1 : n));
  const opts = new Set([answer]);
  while (opts.size < 3) opts.add(Math.floor(Math.random() * 20) + 1);
  return { seq: display, answer, gapIdx, options: Array.from(opts).sort(() => Math.random() - 0.5) };
};

const MissingNumber = () => {
  const [problem, setProblem] = useState(generateProblem());
  const [selected, setSelected] = useState(null);
  const [correct, setCorrect] = useState(null);

  const handleSelect = useCallback((opt) => {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === problem.answer) {
      setCorrect(true);
      setProblem(prev => ({ ...prev, seq: prev.seq.map((n, i) => (i === prev.gapIdx ? prev.answer : n)) }));
      setTimeout(() => { 
        setProblem(generateProblem()); 
        setSelected(null); 
        setCorrect(null); 
      }, 1500);
    } else {
      setCorrect(false);
      setTimeout(() => { 
        setSelected(null); 
        setCorrect(null); 
      }, 800);
    }
  }, [selected, problem]);

  return (
    <JungleLayout title="Missing Number">
      <div className="game-area w-full max-w-xl p-8 opacity-0 animate-fade-in-up">
        <div className="wooden-sign text-lg mb-8 mx-auto w-fit space-y-2">Find the missing number</div>
<br></br>
        <div className="flex justify-center gap-8 mb-12">
          {problem.seq.map((num, i) => (
            <div
              key={i}
              className={`
                w-16 h-16 rounded-full flex items-center justify-center font-bold text-xl shadow-lg
                transition-all duration-300
                ${correct === true && i === problem.gapIdx ? 'scale-110' : ''}
              `}
              style={{
                background: num === -1
                  ? 'hsl(42,30%,88%)'
                  : 'radial-gradient(circle at 35% 30%, hsl(90,30%,55%) 0%, hsl(90,25%,40%) 100%)',
                border: num === -1 ? '3px dashed hsl(32,30%,50%)' : '3px solid hsl(90,30%,30%)',
                color: num === -1 ? 'hsl(32,30%,50%)' : 'hsl(42,35%,95%)',
              }}
            >
              {num === -1 ? '?' : num}
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-4">
          {problem.options.map(opt => (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              className={`option-btn min-w-[60px] ${selected === opt ? (correct ? 'correct' : 'wrong') : ''}`}
            >
              {opt}
            </button>
          ))}
        </div>
        {correct === true && <div className="text-center mt-4 font-bold text-accent text-lg">Correct!</div>}
        {correct === false && <div className="text-center mt-4 font-bold text-card-foreground text-lg">Try again!</div>}
      </div>
    </JungleLayout>
  );
};

export default MissingNumber;