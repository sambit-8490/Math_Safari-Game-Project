import { useState, useCallback } from "react";
import JungleLayout from "./components/JungleLayout";

const balloonColors = [
  "hsl(128,42%,48%)",
  "hsl(198,55%,52%)",
  "hsl(42,65%,52%)",
  "hsl(30,48%,48%)",
  "hsl(160,38%,42%)",
  "hsl(198,42%,42%)",
];


const generateRound = () => {
  const target = Math.floor(Math.random() * 20) + 1;
  const nums = new Set([target]);

  while (nums.size < 6) {
    nums.add(Math.floor(Math.random() * 20) + 1);
  }

  const balloons = Array.from(nums)
    .sort(() => Math.random() - 0.5)
    .map((n, i) => ({
      id: i,
      number: n,
      x: 5 + i * 15,
      delay: Math.random() * 2,
      popped: false,
      shaking: false,
    }));

  return { target, balloons };
};


const BalloonPop = () => {
  const [round, setRound] = useState(generateRound());
  const [message, setMessage] = useState("");
  const [confetti, setConfetti] = useState([]);



  const createConfetti = (x) => {
    const pieces = Array.from({ length: 20 }).map((_, i) => ({
      id: Date.now() + i,
      x,
      y: 40, 
      dx: (Math.random() - 0.5) * 120,
      dy: Math.random() * -120,
      color:
        balloonColors[
          Math.floor(Math.random() * balloonColors.length)
        ],
    }));

    setConfetti(pieces);

    setTimeout(() => {
      setConfetti([]);
    }, 1000);
  };


  const handlePop = useCallback(
    (b) => {
      if (b.popped) return;

      if (b.number === round.target) {
        setRound((prev) => ({
          ...prev,
          balloons: prev.balloons.map((bl) =>
            bl.id === b.id ? { ...bl, popped: true } : bl
          ),
        }));

        createConfetti(b.x);

        setMessage("Correct!");

        setTimeout(() => {
          setRound(generateRound());
          setMessage("");
        }, 1200);
      } else {
        setRound((prev) => ({
          ...prev,
          balloons: prev.balloons.map((bl) =>
            bl.id === b.id ? { ...bl, shaking: true } : bl
          ),
        }));

        setMessage("Try again!");

        setTimeout(() => {
          setRound((prev) => ({
            ...prev,
            balloons: prev.balloons.map((bl) =>
              bl.id === b.id ? { ...bl, shaking: false } : bl
            ),
          }));
          setMessage("");
        }, 500);
      }
    },
    [round.target]
  );


  return (
    <JungleLayout title="Pop the Balloon">
      <div className="game-area w-full max-w-2xl opacity-0 animate-fade-in-up">
        <div className="wooden-sign text-xl mb-6 mx-auto w-fit">
          Pop number {round.target}
        </div>

        <div className="relative h-72 md:h-80 overflow-hidden">

          {confetti.map((piece) => (
            <div
              key={piece.id}
              className="absolute w-2 h-2 animate-confetti"
              style={{
                left: `${piece.x}%`,
                bottom: `${piece.y}%`,
                backgroundColor: piece.color,
                transform: `translate(${piece.dx}px, ${piece.dy}px)`,
              }}
            />
          ))}

          {round.balloons.map((b, i) => (
            <div
              key={`${b.id}-${round.target}`}
              className={`absolute cursor-pointer ${
                b.popped ? "animate-pop" : ""
              } ${b.shaking ? "animate-shake" : ""}`}
              style={{
                left: `${b.x}%`,
                bottom: "5%",
                animation:
                  !b.popped && !b.shaking
                    ? `balloon-bob 3s ease-in-out ${b.delay}s infinite`
                    : undefined,
              }}
              onClick={() => handlePop(b)}
            >
              <svg width="70" height="95" viewBox="0 0 70 95">
                <ellipse cx="35" cy="35" rx="28" ry="32"
                  fill={
                    balloonColors[
                      i % balloonColors.length
                    ]
                  }
                />
                <ellipse cx="25" cy="24" rx="8" ry="5"
                  fill="white" opacity="0.25" transform="rotate(-30,25,24)"/>

                <polygon
                  points="35,67 31,72 39,72"
                  fill={
                    balloonColors[
                      i % balloonColors.length
                    ]
                  }
                />
                <line x1="35" y1="72" x2="35" y2="93"
                  stroke="hsl(32,30%,40%)" strokeWidth="1.5"/>

                <text x="35" y="42" textAnchor="middle"
                  fill="white" fontWeight="bold" fontSize="18" fontFamily="Fredoka">

                  {b.number}
                </text>
              </svg>
            </div>
          ))}
        </div>

        {message && (
          <div
            className={`text-center font-bold text-lg mt-2 ${
              message === "Correct!"
                ? "text-accent"
                : "text-card-foreground"
            }`}
          >
            {message}
          </div>
        )}
      </div>
    </JungleLayout>
  );
};

export default BalloonPop;