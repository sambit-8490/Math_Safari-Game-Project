import { useState, useCallback, useEffect } from "react";
import JungleLayout from "./components/JungleLayout";

const Elephant = ({ leaving }) => (
  <svg width="50" height="50" viewBox="0 0 50 50" className={`transition-all duration-500 ${leaving ? 'opacity-0 translate-x-4' : ''}`}>
    <ellipse cx="27" cy="25" rx="18" ry="13" fill="hsl(0,0%,65%)" />
    <circle cx="12" cy="16" r="10" fill="hsl(0,0%,68%)" />
    <ellipse cx="2" cy="18" rx="7" ry="9" fill="hsl(0,0%,72%)" />
    <path d="M4 22 Q-1 32 3 38" stroke="hsl(0,0%,58%)" strokeWidth="3.5" fill="none" strokeLinecap="round" />
    <circle cx="10" cy="13" r="2.5" fill="hsl(0,0%,15%)" />
    <circle cx="11" cy="12" r="0.8" fill="white" />
    <rect x="14" y="36" width="5" height="10" rx="2" fill="hsl(0,0%,62%)" />
    <rect x="25" y="36" width="5" height="10" rx="2" fill="hsl(0,0%,62%)" />
    <rect x="33" y="36" width="5" height="10" rx="2" fill="hsl(0,0%,62%)" />
    <path d="M43 27 Q48 25 45 32" stroke="hsl(0,0%,58%)" strokeWidth="2" fill="none" />
  </svg>
);

const generateProblem = () => {
  const total = Math.floor(Math.random() * 4) + 4;
  const sub = Math.floor(Math.random() * (total - 1)) + 1;
  const answer = total - sub;
  const opts = new Set([answer]);
  while (opts.size < 3) opts.add(Math.floor(Math.random() * 8) + 1);
  return { total, sub, answer, options: Array.from(opts).sort(() => Math.random() - 0.5) };
};

const SubtractionGame = () => {
  const [problem, setProblem] = useState(generateProblem());
  const [selected, setSelected] = useState(null);
  const [correct, setCorrect] = useState(null);
  const [showLeaving, setShowLeaving] = useState(false);

  useEffect(() => {
    setShowLeaving(false);
    const t = setTimeout(() => setShowLeaving(true), 600);
    return () => clearTimeout(t);
  }, [problem]);

  const handleSelect = useCallback((opt) => {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === problem.answer) {
      setCorrect(true);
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
  }, [selected, problem.answer]);

  return (
    <JungleLayout title="Subtraction with Elephants">
      <div className="game-area w-full max-w-xl p-8 opacity-0 animate-fade-in-up">
        <div className="wooden-sign text-lg mb-6 mx-auto w-fit">
         {problem.total}&nbsp;elephants&nbsp;&nbsp;-&nbsp;&nbsp;{problem.sub}&nbsp;walk away
        </div>
        <div className="flex justify-center gap-1 mb-8 flex-wrap py-4">
          {Array.from({ length: problem.total }).map((_, i) => (
            <Elephant key={i} leaving={showLeaving && i >= problem.total - problem.sub} />
          ))}
        </div>
        <div className="text-center text-lg font-bold text-card-foreground mb-6">How many are left?</div>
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

export default SubtractionGame;