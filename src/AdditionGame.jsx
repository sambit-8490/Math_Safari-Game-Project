import { useState, useCallback, useEffect, useRef } from "react";
import JungleLayout from "./components/JungleLayout";
import { fetchLevel, updateLevel } from "./utils/levelApi";

const Monkey = ({ x, y }) => (
  <g transform={`translate(${x},${y})`}>
    <ellipse cx="20" cy="36" rx="10" ry="12" fill="hsl(30,50%,40%)" />
    <ellipse cx="20" cy="39" rx="7" ry="8" fill="hsl(30,55%,56%)" />
    <circle cx="20" cy="16" r="12" fill="hsl(30,50%,42%)" />
    <circle cx="20" cy="20" r="7.5" fill="hsl(30,55%,58%)" />
    <circle cx="8" cy="13" r="4.5" fill="hsl(30,50%,42%)" />
    <circle cx="8" cy="13" r="2.8" fill="hsl(30,55%,58%)" />
    <circle cx="32" cy="13" r="4.5" fill="hsl(30,50%,42%)" />
    <circle cx="32" cy="13" r="2.8" fill="hsl(30,55%,58%)" />
    <circle cx="15" cy="14" r="3" fill="hsl(0,0%,15%)" />
    <circle cx="25" cy="14" r="3" fill="hsl(0,0%,15%)" />
    <circle cx="16" cy="13" r="1.2" fill="white" />
    <circle cx="26" cy="13" r="1.2" fill="white" />
    <ellipse cx="20" cy="22" rx="2.5" ry="1.5" fill="hsl(0,0%,18%)" />
    <path d="M16 25 Q20 30 24 25" stroke="hsl(0,0%,18%)" strokeWidth="1.2" fill="none" />
    <path d="M12 32 Q6 36 5 42" stroke="hsl(30,50%,38%)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <path d="M28 32 Q34 36 35 42" stroke="hsl(30,50%,38%)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <ellipse cx="14" cy="48" rx="5" ry="3" fill="hsl(30,50%,38%)" />
    <ellipse cx="26" cy="48" rx="5" ry="3" fill="hsl(30,50%,38%)" />
    <path d="M10 40 Q2 34 4 26" stroke="hsl(30,50%,38%)" strokeWidth="2" fill="none" strokeLinecap="round" />
  </g>
);

const generateProblem = (maxNumber) => {
  const a = Math.floor(Math.random() * maxNumber) + 1;
  const b = Math.floor(Math.random() * maxNumber) + 1;
  const answer = a + b;
  const opts = new Set([answer]);
  const maxOption = maxNumber * 2;
  while (opts.size < 3) opts.add(Math.floor(Math.random() * maxOption) + 1);
  return { a, b, answer, options: Array.from(opts).sort(() => Math.random() - 0.5) };
};

const AdditionGame = () => {
  const [level, setLevel] = useState(1);
  const [showLevelUp, setShowLevelUp] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [problem, setProblem] = useState(() => generateProblem(5));
  const [selected, setSelected] = useState(null);
  const [correct, setCorrect] = useState(null);
  const [grouped, setGrouped] = useState(false);

  const levelRef = useRef(1);
  useEffect(() => {
    levelRef.current = level;
  }, [level]);

  // Fetch level on mount
  useEffect(() => {
    const loadLevel = async () => {
      const levelData = await fetchLevel('addition');
      const loadedLevel = levelData.currentLevel;
      setLevel(loadedLevel);
      const maxNumber = loadedLevel === 1 ? 5 : loadedLevel === 2 ? 10 : 20;
      setProblem(generateProblem(maxNumber));
    };
    loadLevel();
  }, []);

  // Calculate max number based on level
  const getMaxNumber = (currentLevel) => {
    if (currentLevel === 1) return 5;
    if (currentLevel === 2) return 10;
    return 20;
  };

  const handleSelect = useCallback((opt) => {
    if (selected !== null || showLevelUp) return;
    setSelected(opt);
    const isCorrect = opt === problem.answer;

    if (isCorrect) {
      setCorrect(true);
      setGrouped(true);

      setAnswers((prev) => {
        const newAnswers = [...prev, true];

        setTimeout(async () => {
          setSelected(null);
          setCorrect(null);
          setGrouped(false);

          if (newAnswers.length >= 5) {
            const accuracy = (newAnswers.filter((a) => a).length / newAnswers.length) * 100;
            const result = await updateLevel("addition", accuracy);
            const newLevel = result ? result.currentLevel : levelRef.current;
            const previousLevel = levelRef.current;
            setLevel(newLevel);
            setAnswers([]);
            if (result && newLevel > previousLevel) {
              setShowLevelUp(newLevel);
              setTimeout(() => setShowLevelUp(false), 3000);
            }
            const maxNumber = getMaxNumber(newLevel);
            setProblem(generateProblem(maxNumber));
          } else {
            const maxNumber = getMaxNumber(levelRef.current);
            setProblem(generateProblem(maxNumber));
          }
        }, 1500);

        return newAnswers;
      });
    } else {
      setCorrect(false);

      setAnswers((prev) => {
        const newAnswers = [...prev, false];

        setTimeout(async () => {
          setSelected(null);
          setCorrect(null);

          if (newAnswers.length >= 5) {
            const accuracy = (newAnswers.filter((a) => a).length / newAnswers.length) * 100;
            const result = await updateLevel("addition", accuracy);
            const newLevel = result ? result.currentLevel : levelRef.current;
            const previousLevel = levelRef.current;
            setLevel(newLevel);
            setAnswers([]);
            if (result && newLevel > previousLevel) {
              setShowLevelUp(newLevel);
              setTimeout(() => setShowLevelUp(false), 3000);
            }
          }
        }, 800);

        return newAnswers;
      });
    }
  }, [selected, problem.answer, showLevelUp]);

  return (
    <JungleLayout title="Addition with Monkeys">
      {showLevelUp && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-card border-2 border-accent rounded-lg p-8 text-center shadow-2xl">
            <div className="text-4xl font-bold text-accent mb-4 animate-bounce">
               Level Up! 
            </div>
            <div className="text-2xl font-bold text-card-foreground">
              Moving to Level {showLevelUp}
            </div>
          </div>
        </div>
      )}
      <div className="game-area w-full max-w-xl p-8 opacity-0 animate-fade-in-up">

        <svg viewBox="0 0 400 24" className="w-full mb-2">
          <rect x="0" y="6" width="400" height="12" rx="6" fill="hsl(25,45%,28%)" />
          <rect x="0" y="9" width="400" height="4" fill="hsl(25,35%,22%)" />
          {/* Climbing vines */}
          <path d="M30 0 Q35 8 28 18" stroke="hsl(130,50%,30%)" strokeWidth="2" fill="none" />
          <ellipse cx="26" cy="4" rx="6" ry="3" fill="hsl(130,50%,38%)" transform="rotate(-20,26,4)" />
          <path d="M100 0 Q95 10 102 20" stroke="hsl(130,50%,30%)" strokeWidth="2" fill="none" />
          <ellipse cx="104" cy="6" rx="5" ry="3" fill="hsl(130,48%,40%)" transform="rotate(15,104,6)" />
          <path d="M200 24 Q205 14 198 4" stroke="hsl(130,50%,28%)" strokeWidth="2" fill="none" />
          <ellipse cx="196" cy="10" rx="6" ry="3" fill="hsl(130,52%,36%)" transform="rotate(-25,196,10)" />
          <path d="M300 0 Q295 12 302 22" stroke="hsl(130,50%,30%)" strokeWidth="2" fill="none" />
          <ellipse cx="304" cy="8" rx="5" ry="3" fill="hsl(130,45%,42%)" transform="rotate(10,304,8)" />
          <path d="M370 24 Q375 12 368 2" stroke="hsl(130,50%,28%)" strokeWidth="2" fill="none" />
          <ellipse cx="366" cy="6" rx="6" ry="3" fill="hsl(130,50%,38%)" transform="rotate(-18,366,6)" />
          {/* Leaves on branch */}
          <ellipse cx="40" cy="2" rx="14" ry="6" fill="hsl(130,48%,38%)" transform="rotate(-15,40,2)" />
          <ellipse cx="200" cy="2" rx="12" ry="5" fill="hsl(130,50%,36%)" />
          <ellipse cx="360" cy="2" rx="14" ry="6" fill="hsl(130,48%,38%)" transform="rotate(15,360,2)" />
        </svg>

        <div className="flex items-center justify-center gap-4 mb-8 flex-wrap py-4">
          <svg viewBox={`0 0 ${problem.a * 42} 52`} className="h-16">
            {Array.from({ length: problem.a }).map((_, i) => <Monkey key={i} x={i * 41} y={0} />)}
          </svg>
          <span className="text-3xl font-bold text-card-foreground">+</span>
          <svg
            viewBox={`0 0 ${problem.b * 42} 52`}
            className={`h-16 transition-transform duration-300 ${grouped ? '-translate-x-6' : ''}`}
          >
            {Array.from({ length: problem.b }).map((_, i) => <Monkey key={i} x={i * 41} y={0} />)}
          </svg>
          <span className="text-3xl font-bold text-card-foreground">= ?</span>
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
        <div className="text-center mt-2 text-sm text-muted-foreground">Level {level}</div>
      </div>
    </JungleLayout>
  );
};

export default AdditionGame;