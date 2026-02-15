import { useState, useCallback } from "react";
import JungleLayout from "./components/JungleLayout";

const Banana = ({ x, y }) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M5 1 Q0 10 3 18 Q6 22 10 18 Q14 10 8 1 Z" fill="hsl(48,82%,55%)" stroke="hsl(42,55%,38%)" strokeWidth="0.5" />
  </g>
);

const generateProblem = () => {
  const left = Math.floor(Math.random() * 9) + 1;
  const right = Math.floor(Math.random() * 9) + 1;
  const answer = left > right ? '>' : left < right ? '<' : '=';
  return { left, right, answer };
};

const CompareGame = () => {
  const [problem, setProblem] = useState(generateProblem());
  const [selected, setSelected] = useState(null);
  const [correct, setCorrect] = useState(null);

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

  const renderBananas = (count) => {
    const cols = Math.min(count, 3);
    const rows = Math.ceil(count / cols);
    return (
      <svg viewBox={`0 0 ${cols * 16 + 4} ${rows * 22 + 4}`} className="w-full h-full max-w-[56px]">
        {Array.from({ length: count }).map((_, i) => (
          <Banana key={i} x={(i % cols) * 16 + 2} y={Math.floor(i / cols) * 22 + 2} />
        ))}
      </svg>
    );
  };

  return (
    <JungleLayout title="Greater or Less?">
      <div className="game-area w-full max-w-lg opacity-0 animate-fade-in-up">
        <div className="flex items-start justify-center gap-6 mb-6">
          {/* Left tree */}
          <div className="flex flex-col items-center">
            <svg viewBox="0 0 80 90" className="w-20 h-22">
              <rect x="36" y="48" width="8" height="42" fill="hsl(25,45%,28%)" rx="3" />
              <ellipse cx="40" cy="32" rx="32" ry="28" fill="hsl(130,42%,35%)" />
              <ellipse cx="30" cy="25" rx="18" ry="16" fill="hsl(130,48%,40%)" />
            </svg>
            <div className="banana-box mt-2">
              {renderBananas(problem.left)}
            </div>
            <div className="font-bold text-xl text-card-foreground mt-1">{problem.left}</div>
          </div>

          {/* Middle - comparison */}
          <div className="flex flex-col items-center justify-center pt-16 min-w-[60px]">
            {correct === true && (
              <div className="wooden-sign text-3xl px-4 py-2">{problem.answer}</div>
            )}
          </div>

          {/* Right tree */}
          <div className="flex flex-col items-center">
            <svg viewBox="0 0 80 90" className="w-20 h-22">
              <rect x="36" y="48" width="8" height="42" fill="hsl(25,45%,28%)" rx="3" />
              <ellipse cx="40" cy="32" rx="32" ry="28" fill="hsl(130,42%,35%)" />
              <ellipse cx="50" cy="25" rx="18" ry="16" fill="hsl(130,48%,40%)" />
            </svg>
            <div className="banana-box mt-2">
              {renderBananas(problem.right)}
            </div>
            <div className="font-bold text-xl text-card-foreground mt-1">{problem.right}</div>
          </div>
        </div>

        <div className="flex justify-center gap-4">
          {['<', '=', '>'].map(opt => (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              className={`wooden-btn text-2xl min-w-[70px] ${selected === opt && correct ? 'correct-btn' : ''} ${selected === opt && correct === false ? 'animate-shake' : ''}`}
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

export default CompareGame;