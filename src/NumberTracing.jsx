import { useState, useRef, useCallback, useEffect } from "react";
import JungleLayout from "./components/JungleLayout";


const NUMBER_PATHS = {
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


// How far ahead of user the flower leads (fraction of total path length)
const FLOWER_LEAD_FRAC  = 0.08;
// Max distance (SVG units) a touch point can be from the path and still count
const PATH_TOLERANCE    = 30;
// Minimum forward movement (SVG units) required to advance — blocks back-tracing
const MIN_FORWARD_STEP  = 2;
// Within this distance of the end the number is "complete"
const COMPLETION_GAP    = 20;



function closestOnPath(pathEl, pt, currentProgress = 0) {
  const total = pathEl.getTotalLength();

  const BACK_ALLOWANCE = 15;    // px behind progress — lets user slightly retrace
  const LOOKAHEAD      = 260;   // absolute px ahead — covers longest stroke on any digit

  const windowLo = Math.max(0,     currentProgress - BACK_ALLOWANCE);
  const windowHi = Math.min(total, currentProgress + LOOKAHEAD);

  const SAMPLES = 220; // dense sampling for smooth curve hits

  let bestLen  = currentProgress;
  let bestDist = Infinity;

  for (let i = 0; i <= SAMPLES; i++) {
    const l = windowLo + (i / SAMPLES) * (windowHi - windowLo);
    const p = pathEl.getPointAtLength(l);
    const d = Math.hypot(p.x - pt.x, p.y - pt.y);
    if (d < bestDist) { bestDist = d; bestLen = l; }
  }

  // Fine refinement around the coarse winner
  const margin = (windowHi - windowLo) / SAMPLES;
  const lo     = Math.max(windowLo, bestLen - margin);
  const hi     = Math.min(windowHi, bestLen + margin);
  const FINE   = 60;

  for (let i = 0; i <= FINE; i++) {
    const l = lo + (i / FINE) * (hi - lo);
    const p = pathEl.getPointAtLength(l);
    const d = Math.hypot(p.x - pt.x, p.y - pt.y);
    if (d < bestDist) { bestDist = d; bestLen = l; }
  }

  return { len: bestLen, dist: bestDist };
}

const FlowerSVG = ({ x, y, size = 22, pulse = false }) => (
  <g transform={`translate(${x - size / 2}, ${y - size / 2})`}>
    {pulse && (
      <circle
        cx={size / 2} cy={size / 2}
        r={size * 0.85}
        fill="none"
        stroke="hsl(330,70%,70%)"
        strokeWidth="1.2"
        opacity="0.45"
      >
        <animate attributeName="r"       values={`${size * 0.6};${size * 1.1};${size * 0.6}`} dur="1.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.45;0.08;0.45"                               dur="1.4s" repeatCount="indefinite" />
      </circle>
    )}
    {[0, 60, 120, 180, 240, 300].map((angle, i) => {
      const rad = (angle * Math.PI) / 180;
      const cx  = size / 2 + Math.cos(rad) * size * 0.28;
      const cy  = size / 2 + Math.sin(rad) * size * 0.28;
      return (
        <ellipse
          key={i}
          cx={cx} cy={cy}
          rx={size * 0.22} ry={size * 0.15}
          fill={i % 2 === 0 ? "hsl(330,65%,65%)" : "hsl(340,60%,75%)"}
          transform={`rotate(${angle},${cx},${cy})`}
        >
          <animate
            attributeName="rx"
            values={`${size * 0.22};${size * 0.26};${size * 0.22}`}
            dur="2s"
            begin={`${i * 0.15}s`}
            repeatCount="indefinite"
          />
        </ellipse>
      );
    })}
    <circle cx={size / 2} cy={size / 2} r={size * 0.16} fill="hsl(45,80%,60%)" />
  </g>
);

const SparklesSVG = ({ x, y }) => (
  <g>
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
      const dist = 12 + (i % 2) * 7;
      const sx   = x + Math.cos((angle * Math.PI) / 180) * dist;
      const sy   = y + Math.sin((angle * Math.PI) / 180) * dist;
      return (
        <circle key={i} cx={sx} cy={sy} r="1.5" fill="hsl(45,90%,65%)">
          <animate attributeName="opacity" values="0;1;0" dur="0.55s" begin={`${i * 0.06}s`} repeatCount="1" fill="freeze" />
          <animate attributeName="r"       values="0;2.5;0" dur="0.55s" begin={`${i * 0.06}s`} repeatCount="1" fill="freeze" />
        </circle>
      );
    })}
  </g>
);


const CONFETTI_COLORS = [
  "hsl(330,65%,65%)", "hsl(45,80%,60%)",
  "hsl(128,50%,50%)", "hsl(200,70%,60%)", "hsl(280,60%,65%)",
];

const ConfettiPiece = ({ x, delay, seed }) => {
  const color = CONFETTI_COLORS[seed % CONFETTI_COLORS.length];
  const drift = ((seed % 7) - 3) * 20;
  const spin  = seed % 2 === 0 ? 360 : -360;
  return (
    <rect x={x} y={-10} width="5" height="8" rx="1" fill={color} opacity="0.9">
      <animate attributeName="y"       values="-10;310"            dur="2.2s" begin={`${delay}s`} repeatCount="1" fill="freeze" />
      <animate attributeName="x"       values={`${x};${x + drift}`} dur="2.2s" begin={`${delay}s`} repeatCount="1" fill="freeze" />
      <animate attributeName="opacity" values="0.9;0.9;0"          dur="2.2s" begin={`${delay}s`} repeatCount="1" fill="freeze" />
      <animateTransform
        attributeName="transform" type="rotate"
        values={`0 ${x} 0;${spin} ${x} 160`}
        dur="2.2s" begin={`${delay}s`} repeatCount="1" fill="freeze"
      />
    </rect>
  );
};


const CONFETTI_DATA = Array.from({ length: 24 }, (_, i) => ({
  x:     8 + (i * 184) / 24,
  delay: (i * 0.075) % 0.9,
  seed:  i,
}));


const NumberTracing = () => {
  const [currentNum,     setCurrentNum]     = useState(1);
  const [completed,      setCompleted]      = useState(false);
  const [instruction,    setInstruction]    = useState("Start at the dot!");
  const [sparkleAt,      setSparkleAt]      = useState(null);
  const [userProgress,   setUserProgress]   = useState(0);  
  const [flowerProgress, setFlowerProgress] = useState(0);   
  const [totalLength,    setTotalLength]    = useState(1);

  const userProgressRef   = useRef(0);
  const flowerProgressRef = useRef(0);
  const totalLengthRef    = useRef(1);
  const isTracingRef      = useRef(false);  
  const completedRef      = useRef(false);

  const svgRef   = useRef(null);
  const pathRef  = useRef(null);
  const rAFRef   = useRef(0);

  // Reset everything for a new number
  const resetForNumber = useCallback(() => {
    cancelAnimationFrame(rAFRef.current);
    isTracingRef.current  = false;
    completedRef.current  = false;
    userProgressRef.current   = 0;
    flowerProgressRef.current = 0;

    setUserProgress(0);
    setFlowerProgress(0);
    setCompleted(false);
    setSparkleAt(null);
    setInstruction("Start at the dot!");

    // Measure path length and boot the flower to its initial lead position
    requestAnimationFrame(() => {
      const p = pathRef.current;
      if (!p) return;
      const total = p.getTotalLength();
      totalLengthRef.current = total;
      setTotalLength(total);

      const initialTarget = FLOWER_LEAD_FRAC * total;
      animateFlower(0, initialTarget, 900);
    });
  }, []);

  useEffect(() => {
    resetForNumber();
  }, [currentNum]); 

 
  const animateFlower = useCallback((fromLen, toLen, duration) => {
    cancelAnimationFrame(rAFRef.current);
    const startTime = performance.now();

    const tick = (now) => {
      const t    = Math.min((now - startTime) / duration, 1);
      const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const len  = fromLen + (toLen - fromLen) * ease;

      flowerProgressRef.current = len;
      setFlowerProgress(len);

      if (t < 1) {
        rAFRef.current = requestAnimationFrame(tick);
      }
    };

    rAFRef.current = requestAnimationFrame(tick);
  }, []);

 
  const toSVGPoint = useCallback((e) => {
    const svg  = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    const cx   = "touches" in e ? e.touches[0].clientX : e.clientX;
    const cy   = "touches" in e ? e.touches[0].clientY : e.clientY;
    return {
      x: ((cx - rect.left) / rect.width)  * 200,
      y: ((cy - rect.top)  / rect.height) * 300,
    };
  }, []);

  
  const handleStart = useCallback((e) => {
    if (completedRef.current) return;
    const p = pathRef.current;
    if (!p) return;

    const pt            = toSVGPoint(e);
    const { len, dist } = closestOnPath(p, pt, userProgressRef.current);

    // Must touch near the path
    if (dist > PATH_TOLERANCE) return;

    // Must touch near or before current progress (can't teleport forward)
    if (len > userProgressRef.current + PATH_TOLERANCE * 1.5) return;

    isTracingRef.current = true;
    setInstruction("Keep going!");
  }, [toSVGPoint]);

 
  const handleMove = useCallback((e) => {
    if (!isTracingRef.current || completedRef.current) return;
    e.preventDefault();

    const p = pathRef.current;
    if (!p) return;

    const total             = totalLengthRef.current;
    const pt                = toSVGPoint(e);
    const { len, dist }     = closestOnPath(p, pt, userProgressRef.current);

  
    if (dist > PATH_TOLERANCE) {
      setInstruction("Stay on the path!");
      return;
    }


    const prev = userProgressRef.current;
    if (len < prev + MIN_FORWARD_STEP) return;

    //  can't skip past the flower
    const gate       = flowerProgressRef.current;
    const newProgress = Math.min(len, gate);
    if (newProgress <= prev + MIN_FORWARD_STEP * 0.5) return;

    userProgressRef.current = newProgress;
    setUserProgress(newProgress);


    const targetFlower = Math.min(newProgress + FLOWER_LEAD_FRAC * total, total);
    if (targetFlower > flowerProgressRef.current + 1) {
      flowerProgressRef.current = targetFlower;
      setFlowerProgress(targetFlower);
    }

    setInstruction("Keep going!");

    // Completion check 
    if (newProgress >= total - COMPLETION_GAP) {
      isTracingRef.current  = false;
      completedRef.current  = true;
      setCompleted(true);
      setInstruction("🌟 GREAT JOB! 🌟");


      const endPt = p.getPointAtLength(total);
      flowerProgressRef.current = total;
      setFlowerProgress(total);
      setSparkleAt({ x: endPt.x, y: endPt.y });
      setTimeout(() => setSparkleAt(null), 900);

      setTimeout(() => setCurrentNum((n) => (n >= 9 ? 1 : n + 1)), 2600);
    }
  }, [toSVGPoint]);

  const handleEnd = useCallback(() => {
    if (!isTracingRef.current) return;
    isTracingRef.current = false;
    if (!completedRef.current) setInstruction("Start at the dot!");
  }, []);

  
  const safeFlower  = Math.min(flowerProgress, totalLength);
  const flowerPt    = pathRef.current
    ? pathRef.current.getPointAtLength(safeFlower)
    : { x: 100, y: 40 };

  const startPt     = pathRef.current
    ? pathRef.current.getPointAtLength(0)
    : { x: 100, y: 40 };

 
  const dashOffset = totalLength - userProgress;

  const showStartDot = !completed && userProgress < PATH_TOLERANCE;

  return (
    <JungleLayout title={`Trace Number ${currentNum}`}>
      <div className="game-area w-full max-w-md relative opacity-0 animate-fade-in-up">

        {/* Instruction */}
        <div
          className="text-center mb-3 font-bold text-lg text-card-foreground"
          style={{ minHeight: 32 }}
        >
          {instruction}
        </div>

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
          {/* Hidden measurement path — keeps pathRef synced to current number */}
          <path
            ref={pathRef}
            d={NUMBER_PATHS[currentNum] || ""}
            fill="none"
            stroke="transparent"
            strokeWidth="0"
          />

          {/* Dotted guide path */}
          <path
            d={NUMBER_PATHS[currentNum] || ""}
            fill="none"
            stroke={completed ? "hsl(128,50%,45%)" : "hsl(32,20%,80%)"}
            strokeWidth="20"
            strokeDasharray={completed ? "none" : "4 8"}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ transition: "stroke 0.5s ease" }}
          />

          {/* Green progress trace — grows exactly along the SVG path */}
          {!completed && userProgress > 0 && (
            <path
              d={NUMBER_PATHS[currentNum] || ""}
              fill="none"
              stroke="hsl(128,55%,48%)"
              strokeWidth="18"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={`${totalLength} ${totalLength}`}
              strokeDashoffset={dashOffset}
              opacity="0.70"
            />
          )}

          {/* Completed: solid green */}
          {completed && (
            <path
              d={NUMBER_PATHS[currentNum] || ""}
              fill="none"
              stroke="hsl(128,50%,45%)"
              strokeWidth="20"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Start dot — glowing ring to show where to begin */}
          {showStartDot && (
            <g>
              <circle cx={startPt.x} cy={startPt.y} r="10" fill="hsl(45,80%,60%)" opacity="0.2">
                <animate attributeName="r"       values="8;15;8"      dur="1.2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.2;0.05;0.2" dur="1.2s" repeatCount="indefinite" />
              </circle>
              <circle cx={startPt.x} cy={startPt.y} r="6" fill="hsl(45,80%,60%)" opacity="0.9" />
            </g>
          )}

          {/* Flower — position driven entirely by flowerProgress path-length */}
          {!completed && (
            <FlowerSVG
              x={flowerPt.x}
              y={flowerPt.y}
              size={22}
              pulse={!isTracingRef.current}
            />
          )}

          {/* Sparkles */}
          {sparkleAt && <SparklesSVG x={sparkleAt.x} y={sparkleAt.y} />}

          {/* Confetti */}
          {completed && CONFETTI_DATA.map((c, i) => (
            <ConfettiPiece key={i} x={c.x} delay={c.delay} seed={c.seed} />
          ))}

          {/* Completion stars */}
          {completed && (
            <g>
              <text x="100" y="145" textAnchor="middle" fontSize="20" fill="hsl(45,85%,55%)" fontWeight="bold">
                ✨
                <animate attributeName="font-size" values="20;28;20" dur="0.9s" repeatCount="indefinite" />
              </text>
              <text x="58" y="172" textAnchor="middle" fontSize="15" fill="hsl(45,85%,55%)">
                ✨
                <animate attributeName="opacity" values="0.4;1;0.4" dur="0.75s"             repeatCount="indefinite" />
              </text>
              <text x="142" y="172" textAnchor="middle" fontSize="15" fill="hsl(45,85%,55%)">
                ✨
                <animate attributeName="opacity" values="0.4;1;0.4" dur="0.75s" begin="0.28s" repeatCount="indefinite" />
              </text>
            </g>
          )}
        </svg>

        {completed && (
          <div className="text-center mt-4 font-bold text-accent text-2xl animate-bounce-gentle">
            <div className="text-pink-400">
            GREAT JOB!!! </div>
          </div>
        )}

      </div>
    </JungleLayout>
  );
};

export default NumberTracing;