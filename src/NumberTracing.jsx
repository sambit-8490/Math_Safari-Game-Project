import { useState, useRef, useCallback } from "react";
import JungleLayout from "./components/JungleLayout";

const numberPaths = {
  1: "M 80 60 L 100 40 L 100 260 M 65 260 L 135 260",
  2: "M 55 80 Q 55 35 100 35 Q 150 35 150 80 Q 150 130 100 170 L 50 260 L 155 260",
  3: "M 55 55 Q 100 25 145 60 Q 160 95 105 130 Q 160 170 145 215 Q 125 260 60 255",
  4: "M 130 260 L 130 40 L 40 190 L 165 190",
  5: "M 145 40 L 60 40 L 55 130 Q 100 110 145 145 Q 165 195 130 240 Q 100 265 55 250",
  6: "M 130 50 Q 65 35 50 120 L 50 200 Q 50 265 100 265 Q 155 265 155 200 Q 155 140 100 140 Q 55 140 50 190",
  7: "M 45 40 L 155 40 L 85 260",
  8: "M 100 130 Q 45 95 45 65 Q 45 30 100 35 Q 155 30 155 65 Q 155 95 100 130 Q 45 165 45 225 Q 45 265 100 265 Q 155 265 155 225 Q 155 165 100 130",
  9: "M 75 260 Q 145 245 145 175 L 145 85 Q 145 35 100 35 Q 55 35 50 85 Q 50 135 100 140 Q 145 140 145 95",
};

const numberWaypoints = {
  1: [{ x: 100, y: 40 }, { x: 100, y: 80 }, { x: 100, y: 120 }, { x: 100, y: 160 }, { x: 100, y: 200 }, { x: 100, y: 240 }, { x: 100, y: 260 }],
  2: [{ x: 55, y: 80 }, { x: 80, y: 40 }, { x: 120, y: 40 }, { x: 150, y: 80 }, { x: 130, y: 130 }, { x: 100, y: 170 }, { x: 70, y: 220 }, { x: 50, y: 260 }, { x: 100, y: 260 }, { x: 155, y: 260 }],
  3: [{ x: 55, y: 55 }, { x: 100, y: 35 }, { x: 145, y: 60 }, { x: 130, y: 100 }, { x: 105, y: 130 }, { x: 140, y: 170 }, { x: 145, y: 215 }, { x: 110, y: 250 }, { x: 60, y: 255 }],
  4: [{ x: 130, y: 40 }, { x: 130, y: 100 }, { x: 130, y: 160 }, { x: 130, y: 220 }, { x: 130, y: 260 }, { x: 40, y: 190 }, { x: 80, y: 190 }, { x: 165, y: 190 }],
  5: [{ x: 145, y: 40 }, { x: 100, y: 40 }, { x: 60, y: 40 }, { x: 55, y: 85 }, { x: 55, y: 130 }, { x: 100, y: 125 }, { x: 145, y: 155 }, { x: 140, y: 220 }, { x: 100, y: 258 }, { x: 55, y: 250 }],
  6: [{ x: 130, y: 50 }, { x: 80, y: 40 }, { x: 50, y: 90 }, { x: 50, y: 150 }, { x: 50, y: 210 }, { x: 80, y: 260 }, { x: 120, y: 260 }, { x: 155, y: 220 }, { x: 155, y: 170 }, { x: 120, y: 140 }, { x: 70, y: 140 }],
  7: [{ x: 45, y: 40 }, { x: 100, y: 40 }, { x: 155, y: 40 }, { x: 130, y: 110 }, { x: 110, y: 180 }, { x: 85, y: 260 }],
  8: [{ x: 100, y: 35 }, { x: 55, y: 55 }, { x: 55, y: 95 }, { x: 100, y: 130 }, { x: 155, y: 95 }, { x: 155, y: 55 }, { x: 55, y: 170 }, { x: 55, y: 235 }, { x: 100, y: 265 }, { x: 155, y: 235 }, { x: 155, y: 170 }],
  9: [{ x: 100, y: 35 }, { x: 55, y: 60 }, { x: 50, y: 110 }, { x: 80, y: 140 }, { x: 130, y: 140 }, { x: 145, y: 100 }, { x: 145, y: 60 }, { x: 145, y: 175 }, { x: 120, y: 250 }, { x: 75, y: 260 }],
};

const NumberTracing = () => {
  const [currentNum, setCurrentNum] = useState(1);
  const [tracePoints, setTracePoints] = useState([]);
  const [isTracing, setIsTracing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showLeaf, setShowLeaf] = useState(false);
  const svgRef = useRef(null);

  const getPos = useCallback((e) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * 200,
      y: ((clientY - rect.top) / rect.height) * 300,
    };
  }, []);

  const checkWaypoints = useCallback((points) => {
    const wps = numberWaypoints[currentNum] || [];
    let hit = 0;
    for (const wp of wps) {
      for (const p of points) {
        if (Math.sqrt((p.x - wp.x) ** 2 + (p.y - wp.y) ** 2) < 28) { hit++; break; }
      }
    }
    return wps.length > 0 ? hit / wps.length : 0;
  }, [currentNum]);

  const handleStart = (e) => {
    if (success) return;
    setIsTracing(true);
    setTracePoints([getPos(e)]);
  };

  const handleMove = (e) => {
    if (!isTracing || success) return;
    e.preventDefault();
    setTracePoints(prev => [...prev, getPos(e)]);
  };

  const handleEnd = () => {
    if (!isTracing) return;
    setIsTracing(false);
    if (checkWaypoints(tracePoints) >= 0.7) {
      setSuccess(true);
      setShowLeaf(true);
      setTimeout(() => {
        setShowLeaf(false);
        setSuccess(false);
        setTracePoints([]);
        setCurrentNum(n => (n >= 9 ? 1 : n + 1));
      }, 1500);
    } else {
      setTracePoints([]);
    }
  };

  const traceD = tracePoints.length > 1
    ? `M ${tracePoints[0].x} ${tracePoints[0].y} ${tracePoints.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ')}`
    : '';

  return (
    <JungleLayout title={`Trace Number ${currentNum}`}>
      <div className="game-area w-full max-w-md relative opacity-0 animate-fade-in-up">
        <svg
          ref={svgRef}
          viewBox="0 0 200 300"
          className="w-full cursor-crosshair touch-none select-none"
          onMouseDown={handleStart}
          onMouseMove={handleMove}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
          onTouchStart={handleStart}
          onTouchMove={handleMove}
          onTouchEnd={handleEnd}
        >
          <path
            d={numberPaths[currentNum] || ""}
            fill="none"
            stroke={success ? "hsl(128,50%,45%)" : "hsl(32,30%,65%)"}
            strokeWidth="14"
            strokeDasharray={success ? "none" : "4 8"}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ transition: 'stroke 0.3s ease' }}
          />
          {traceD && (
            <path d={traceD} fill="none" stroke="hsl(128,55%,42%)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
          )}
          {!success && (numberWaypoints[currentNum] || []).map((wp, i) => (
            <circle key={i} cx={wp.x} cy={wp.y} r="4" fill="hsl(32,30%,70%)" opacity="0.35" />
          ))}
        </svg>
        {showLeaf && (
          <svg className="absolute top-0 left-1/2 w-8 h-8 animate-leaf-fall pointer-events-none" viewBox="0 0 30 30">
            <ellipse cx="15" cy="12" rx="10" ry="6" fill="hsl(130,55%,42%)" transform="rotate(-30,15,12)" />
            <line x1="15" y1="6" x2="15" y2="25" stroke="hsl(130,40%,30%)" strokeWidth="1.5" />
          </svg>
        )}
        {success && <div className="text-center mt-4 font-bold text-accent text-xl">Well done!</div>}
      </div>
    </JungleLayout>
  );
};

export default NumberTracing;