import { useState, useCallback, useRef, useEffect } from "react";
import JungleLayout from "./components/JungleLayout";

const generateProblem = () => {
  const forward = Math.random() > 0.4;
  const steps = Math.floor(Math.random() * 4) + 1;
  let monkeyPos;
  if (forward) {
    monkeyPos = Math.floor(Math.random() * (18 - steps)) + 1;
  } else {
    monkeyPos = Math.floor(Math.random() * (18 - steps)) + steps + 1;
  }
  const answer = forward ? monkeyPos + steps : monkeyPos - steps;
  return { monkeyPos, steps, forward, answer };
};

const stonePositions = [
  // 1-5
  { x: 55, y: 75 },
  { x: 130, y: 68 },
  { x: 210, y: 80 },
  { x: 290, y: 70 },
  { x: 370, y: 82 },
  //6,7
  { x: 410, y: 115 },
  { x: 375, y: 175 },
  // 8-12
  { x: 295, y: 195 },
  { x: 215, y: 182 },
  { x: 135, y: 200 },
  { x: 60, y: 188 },
  // 12,13
  { x: 35, y: 255 },
  { x: 65, y: 318 },
  // 14 - 18
  { x: 145, y: 332 },
  { x: 225, y: 318 },
  { x: 305, y: 338 },
  { x: 385, y: 325 },
  // 19-20
  { x: 420, y: 390 },
  { x: 375, y: 450 },
  { x: 290, y: 465 },
];

const PathMonkey = ({ stoneIndex, isDragging, onMouseDown, position, dragOffset }) => {
  const pos = position || stonePositions[stoneIndex - 1];
  if (!pos) return null;
  
  // Apply drag offset if dragging
  const displayPos = isDragging && dragOffset
    ? { x: pos.x + dragOffset.x, y: pos.y + dragOffset.y }
    : pos;
  
  return (
    <g 
      onMouseDown={onMouseDown}
      style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      className="monkey-group"
    >
      <g transform={`translate(${displayPos.x - 16}, ${displayPos.y - 48})`}>
        <ellipse cx="16" cy="28" rx="8" ry="10" fill="hsl(30,50%,40%)" />
        <ellipse cx="16" cy="30" rx="5.5" ry="6.5" fill="hsl(30,55%,56%)" />
        <circle cx="16" cy="11" r="9" fill="hsl(30,50%,42%)" />
        <circle cx="16" cy="14" r="5.5" fill="hsl(30,55%,58%)" />
        <circle cx="7" cy="8" r="3.5" fill="hsl(30,50%,42%)" />
        <circle cx="7" cy="8" r="2.2" fill="hsl(30,55%,58%)" />
        <circle cx="25" cy="8" r="3.5" fill="hsl(30,50%,42%)" />
        <circle cx="25" cy="8" r="2.2" fill="hsl(30,55%,58%)" />
        <circle cx="13" cy="9" r="2" fill="hsl(0,0%,15%)" />
        <circle cx="19" cy="9" r="2" fill="hsl(0,0%,15%)" />
        <circle cx="13.5" cy="8.5" r="0.7" fill="white" />
        <circle cx="19.5" cy="8.5" r="0.7" fill="white" />
        <ellipse cx="16" cy="15" rx="1.3" ry="0.8" fill="hsl(0,0%,18%)" />
        <path d="M13 17 Q16 20 19 17" stroke="hsl(0,0%,18%)" strokeWidth="0.7" fill="none" />
        <path d="M9 24 Q4 28 3 33" stroke="hsl(30,50%,38%)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M23 24 Q28 28 29 33" stroke="hsl(30,50%,38%)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <ellipse cx="10" cy="38" rx="4.5" ry="2.5" fill="hsl(30,50%,38%)" />
        <ellipse cx="22" cy="38" rx="4.5" ry="2.5" fill="hsl(30,50%,38%)" />
        <path d="M8 32 Q2 26 4 20" stroke="hsl(30,50%,38%)" strokeWidth="1.6" fill="none" strokeLinecap="round" className="origin-[8px_32px] animate-sway" />
      </g>
    </g>
  );
};

const NumberPath = () => {
  const [problem, setProblem] = useState(generateProblem());
  const [selected, setSelected] = useState(null);
  const [correct, setCorrect] = useState(null);
  const [monkeyAt, setMonkeyAt] = useState(problem.monkeyPos);
  const [hopping, setHopping] = useState(false);
  
  // Drag and drop states
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(null);
  const svgRef = useRef(null);
  const startMousePosRef = useRef(null);

  const handleClick = useCallback((num) => {
    if (selected !== null || hopping || isDragging) return;
    setSelected(num);
    if (num === problem.answer) {
      setCorrect(true);
      setHopping(true);
      setMonkeyAt(num);
      setTimeout(() => {
        const next = generateProblem();
        setProblem(next);
        setMonkeyAt(next.monkeyPos);
        setSelected(null);
        setCorrect(null);
        setHopping(false);
      }, 1500);
    } else {
      setCorrect(false);
      setTimeout(() => { 
        setSelected(null); 
        setCorrect(null); 
      }, 800);
    }
  }, [selected, problem.answer, hopping, isDragging]);

  // Get SVG coordinates from mouse event
  const getSVGCoordinates = useCallback((e) => {
    const svg = svgRef.current;
    if (!svg) return null;
    
    const point = svg.createSVGPoint();
    point.x = e.clientX;
    point.y = e.clientY;
    const ctm = svg.getScreenCTM();
    return point.matrixTransform(ctm.inverse());
  }, []);

  // handle mouse down 
  const handleMouseDown = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (hopping || correct === true) return;
    
    const svgPoint = getSVGCoordinates(e);
    if (!svgPoint) return;
    
    const monkeyPos = stonePositions[monkeyAt - 1];
    
    // calculate offset from monkey center
    setDragOffset({
      x: svgPoint.x - monkeyPos.x,
      y: svgPoint.y - monkeyPos.y
    });
    
    startMousePosRef.current = { x: svgPoint.x, y: svgPoint.y };
    setIsDragging(true);
  }, [hopping, correct, monkeyAt, getSVGCoordinates]);

  // handle mouse move during drag
  const handleMouseMove = useCallback((e) => {
    if (!isDragging || !dragOffset) return;
    e.preventDefault();
    
    const svgPoint = getSVGCoordinates(e);
    if (!svgPoint) return;
    
    // Update drag offset based on mouse movement
    setDragOffset({
      x: svgPoint.x - stonePositions[monkeyAt - 1].x,
      y: svgPoint.y - stonePositions[monkeyAt - 1].y
    });
  }, [isDragging, dragOffset, monkeyAt, getSVGCoordinates]);

  // handle the mouse up - drop the monkey
  const handleMouseUp = useCallback((e) => {
    if (!isDragging) return;
    e.preventDefault();
    
    const svgPoint = getSVGCoordinates(e);
    if (!svgPoint) {
      setIsDragging(false);
      setDragOffset(null);
      return;
    }
    
    // Find the nearest stone
    let nearestStone = null;
    let minDistance = 30; // Snap distance
    
    stonePositions.forEach((pos, index) => {
      const distance = Math.sqrt(
        Math.pow(svgPoint.x - pos.x, 2) + 
        Math.pow(svgPoint.y - pos.y, 2)
      );
      if (distance < minDistance) {
        minDistance = distance;
        nearestStone = index + 1;
      }
    });
    
    // Check if dropped on correct stone
    if (nearestStone === problem.answer) {
      setCorrect(true);
      setHopping(true);
      setMonkeyAt(nearestStone);
      setTimeout(() => {
        const next = generateProblem();
        setProblem(next);
        setMonkeyAt(next.monkeyPos);
        setSelected(null);
        setCorrect(null);
        setHopping(false);
      }, 1500);
    }
    // If dropped on wrong stone or no stone, just snap back 
    
    // Reset drag state
    setIsDragging(false);
    setDragOffset(null);
    startMousePosRef.current = null;
  }, [isDragging, problem.answer, getSVGCoordinates]);

  // Add global event listeners when dragging
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // Prevent default drag behavior on the whole SVG
  const handleDragStart = useCallback((e) => {
    e.preventDefault();
  }, []);

  return (
    <JungleLayout title="Jungle Number Path">
      <div className="game-area w-full max-w-2xl p-2 opacity-0 animate-fade-in-up">
        <div className="wooden-sign text-base md:text-lg mb-4 mx-auto w-fit">
          Monkey is at <span className="text-accent-foreground font-extrabold">{problem.monkeyPos}</span>. Move{' '}
          <span className="text-accent-foreground font-extrabold">{problem.steps}</span> step{problem.steps > 1 ? 's' : ''}{' '}
          <span className="text-accent-foreground font-extrabold">{problem.forward ? 'forward →' : '← backward'}</span>
        </div>

        <div className="relative mx-auto mb-4" style={{ maxWidth: '480px' }}>
          <svg 
            ref={svgRef}
            viewBox="0 0 460 520" 
            className="w-full select-none"
            style={{ userSelect: 'none' }}
            onDragStart={handleDragStart}
          >
            {/* Path lines */}
            {stonePositions.map((pos, i) => {
              if (i === 0) return null;
              const prev = stonePositions[i - 1];
              const mx = (prev.x + pos.x) / 2;
              const my = (prev.y + pos.y) / 2 + (i % 2 === 0 ? -10 : 10);
              return (
                <path
                  key={`line-${i}`}
                  d={`M${prev.x} ${prev.y} Q${mx} ${my} ${pos.x} ${pos.y}`}
                  stroke="hsl(30,35%,30%)"
                  strokeWidth="4"
                  fill="none"
                  opacity="0.4"
                />
              );
            })}

            {/* Stones - make them clickable for the original functionality */}
            {stonePositions.map((pos, i) => {
              const num = i + 1;
              const isMonkeyHere = num === monkeyAt && !isDragging;
              const isAnswer = num === problem.answer && correct === true;
              const isWrong = num === selected && correct === false;
              return (
                <g 
                  key={num} 
                  onClick={() => !isDragging && handleClick(num)} 
                  className="cursor-pointer"
                >
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r="22"
                    fill={isAnswer ? 'hsl(128,45%,50%)' : 'url(#stoneGrad)'}
                    stroke={isMonkeyHere ? 'hsl(128,50%,45%)' : 'hsl(25,45%,28%)'}
                    strokeWidth={isMonkeyHere ? "3" : "2"}
                    className={isWrong ? 'animate-shake' : ''}
                  />
                  {isAnswer && (
                    <circle cx={pos.x} cy={pos.y} r="24" fill="none" stroke="hsl(128,50%,45%)" strokeWidth="2" opacity="0.5">
                      <animate attributeName="r" values="24;30;24" dur="1s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.5;0;0.5" dur="1s" repeatCount="indefinite" />
                    </circle>
                  )}
                  <text
                    x={pos.x}
                    y={pos.y + 5}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="bold"
                    fontFamily="Fredoka"
                    fill={isAnswer ? 'white' : 'hsl(30,40%,18%)'}
                    pointerEvents="none"
                  >
                    {num}
                  </text>
                </g>
              );
            })}

            <defs>
              <radialGradient id="stoneGrad" cx="40%" cy="35%">
                <stop offset="0%" stopColor="hsl(42,45%,80%)" />
                <stop offset="100%" stopColor="hsl(32,40%,58%)" />
              </radialGradient>
            </defs>

            <PathMonkey 
              stoneIndex={monkeyAt} 
              isDragging={isDragging}
              onMouseDown={handleMouseDown}
              dragOffset={dragOffset}
            />

            <text x={stonePositions[0].x} y={stonePositions[0].y - 30} textAnchor="middle" fontSize="10" fill="hsl(130,40%,30%)" fontWeight="bold" fontFamily="Fredoka">START</text>
            <text x={stonePositions[19].x} y={stonePositions[19].y + 35} textAnchor="middle" fontSize="10" fill="hsl(130,40%,30%)" fontWeight="bold" fontFamily="Fredoka">FINISH</text>

            <g opacity="0.3">
              <path d="M20 130 Q25 120 30 130" stroke="hsl(130,40%,35%)" strokeWidth="1.5" fill="none" />
              <path d="M440 230 Q445 220 450 230" stroke="hsl(130,40%,35%)" strokeWidth="1.5" fill="none" />
              <path d="M15 380 Q20 370 25 380" stroke="hsl(130,40%,35%)" strokeWidth="1.5" fill="none" />
            </g>
          </svg>
        </div>

        {correct === true && <div className="absolute bottom-3 left-1/2 -translate-x-1/2 font-bold text-accent text-lg">Correct!!!</div>}
        {correct === false && <div className="absolute bottom-3 left-1/2 -translate-x-1/2 font-bold text-card-foreground text-lg">Try again!</div>}
      </div>
    </JungleLayout>
  );
};

export default NumberPath;