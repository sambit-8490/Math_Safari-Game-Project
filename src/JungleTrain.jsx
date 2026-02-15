import { useState, useCallback } from "react";
import JungleLayout from "./components/JungleLayout";

const generateSequence = () => {
  const step = Math.random() > 0.5 ? 2 : 1;
  const start = Math.floor(Math.random() * 10) + 1;
  const seq = Array.from({ length: 5 }, (_, i) => start + i * step);
  const gapIdx = Math.floor(Math.random() * 3) + 1;
  const answer = seq[gapIdx];
  const display = seq.map((n, i) => (i === gapIdx ? -1 : n));
  const opts = new Set([answer]);
  while (opts.size < 3) opts.add(Math.floor(Math.random() * 20) + 1);
  return { seq: display, gapIdx, answer, options: Array.from(opts).sort(() => Math.random() - 0.5) };
};

const JungleTrain = () => {
  const [round, setRound] = useState(generateSequence());
  const [selected, setSelected] = useState(null);
  const [correct, setCorrect] = useState(null);
  const [trainPhase, setTrainPhase] = useState('idle');

  const handleSelect = useCallback((opt) => {
    if (selected !== null || trainPhase !== 'idle') return;
    setSelected(opt);
    if (opt === round.answer) {
      setCorrect(true);
      setRound(prev => ({ ...prev, seq: prev.seq.map((n, i) => (i === prev.gapIdx ? prev.answer : n)) }));
      // train exits right
      setTimeout(() => setTrainPhase('moving-out'), 400);
      // After exit, new sequence & enter from left 
      setTimeout(() => {
        setRound(generateSequence());
        setTrainPhase('moving-in');
        setSelected(null);
        setCorrect(null);
      }, 2200);
    
      setTimeout(() => {
        setTrainPhase('idle');
      }, 3800);
    } else {
      setCorrect(false);
      setTimeout(() => { 
        setSelected(null); 
        setCorrect(null); 
      }, 800);
    }
  }, [selected, round, trainPhase]);

  const getTrainStyle = (phase) => {
    if (phase === 'moving-out') return { transform: 'translateX(-120%)', transition: 'transform 1.8s ease-in' };
    if (phase === 'moving-in') return { transform: 'translateX(120%)', transition: 'none' };
    return { transform: 'translateX(0)', transition: 'none' };
  };

  return (
    <JungleLayout title="Jungle Train">
      <div className="game-area w-full max-w-2xl overflow-hidden py-8 opacity-0 animate-fade-in-up">
        <div
          className="space-y-10 flex items-end gap-0 mb-2"
          style={getTrainStyle(trainPhase)}
          ref={(el) => {
            if (el && trainPhase === 'moving-in') {
              el.getBoundingClientRect();
              requestAnimationFrame(() => {
                el.style.transition = 'transform 1.5s ease-out';
                el.style.transform = 'translateX(0)';
              });
            }
          }}
        >
          {/* Engine */}
          <svg width="65" height="65" viewBox="0 0 65 65" className="flex-shrink-0">
            <rect x="5" y="12" width="45" height="35" rx="5" fill="hsl(128,40%,35%)" />
            <rect x="12" y="4" width="25" height="12" rx="3" fill="hsl(128,45%,40%)" />
            <rect x="50" y="15" width="10" height="20" rx="3" fill="hsl(30,40%,28%)" />
            <circle cx="18" cy="52" r="7" fill="hsl(0,0%,28%)" stroke="hsl(0,0%,38%)" strokeWidth="2" />
            <circle cx="38" cy="52" r="7" fill="hsl(0,0%,28%)" stroke="hsl(0,0%,38%)" strokeWidth="2" />
            <circle cx="52" cy="52" r="7" fill="hsl(0,0%,28%)" stroke="hsl(0,0%,38%)" strokeWidth="2" />
          </svg>
          {/* Compartments */}
          {round.seq.map((num, i) => (
            <svg key={i} width="58" height="55" viewBox="0 0 58 55" className="flex-shrink-0">
              <rect
                x="2" y="8" width="54" height="30" rx="4"
                fill={num === -1 ? 'hsl(42,30%,85%)' : 'hsl(198,50%,55%)'}
                stroke="hsl(32,30%,40%)" strokeWidth="2"
                strokeDasharray={num === -1 ? '4 2' : 'none'}
              />
              <text x="29" y="30" textAnchor="middle" fill={num === -1 ? 'hsl(32,30%,60%)' : 'white'} fontWeight="bold" fontSize="16" fontFamily="Fredoka">
                {num === -1 ? '?' : num}
              </text>
              <circle cx="16" cy="47" r="5" fill="hsl(0,0%,28%)" stroke="hsl(0,0%,38%)" strokeWidth="2" />
              <circle cx="42" cy="47" r="5" fill="hsl(0,0%,28%)" stroke="hsl(0,0%,38%)" strokeWidth="2" />
            </svg>
          ))}
        </div>
        {/* Track */}
        <div className="h-3 rounded-full mb-6" style={{ background: 'hsl(25,30%,30%)' }}>
          <div className="h-1 rounded-full mt-1 mx-1" style={{ background: 'hsl(25,20%,40%)' }} />
        </div>
        <br></br>
    
        <div className="flex justify-center gap-4">
          {round.options.map(opt => (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              className={`option-btn min-w-[60px] ${selected === opt ? (correct ? 'correct' : 'wrong') : ''}`}
            >
              {opt}
            </button>
          ))}
        </div>
    
        {correct === true && <div className="text-center mt-4 font-bold text-accent text-lg">The train moves on!</div>}
        {correct === false && <div className="text-center mt-4 font-bold text-card-foreground text-lg">Try again!</div>}
      </div>
    </JungleLayout>
  );
};

export default JungleTrain;