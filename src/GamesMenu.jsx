import { useNavigate } from "react-router-dom";
import JungleLayout from "./components/JungleLayout";

const BearPaw = ({ className }) => (
  <svg className={className} viewBox="0 0 100 120" fill="currentColor" opacity="0.12">
    <ellipse cx="50" cy="78" rx="28" ry="32"/>
    <circle cx="22" cy="32" r="12"/>
    <circle cx="42" cy="20" r="13"/>
    <circle cx="62" cy="20" r="13"/>
    <circle cx="80" cy="32" r="11"/>
  </svg>
);

const games = [
  { path: '/games/tracing', name: 'Number Tracing', desc: 'Learn to write numbers' },
  { path: '/games/balloons', name: 'Balloon Pop', desc: 'Pop the right number' },
  { path: '/games/addition', name: 'Addition', desc: 'Add with monkeys' },
  { path: '/games/subtraction', name: 'Subtraction', desc: 'Subtract with elephants' },
  { path: '/games/train', name: 'Jungle Train', desc: 'Complete the sequence' },
  { path: '/games/missing', name: 'Missing Number', desc: 'Find the missing stone' },
  { path: '/games/compare', name: 'Compare', desc: 'Greater or less?' },
  { path: '/games/number-path', name: 'Number Path', desc: 'Count & move forward' },
];

const gameIcons = [
  // Tracing - pencil with number
  <svg key="t" viewBox="0 0 48 48" className="w-14 h-14">
    <rect x="10" y="8" width="28" height="32" rx="4" fill="hsl(42,40%,88%)" stroke="hsl(32,30%,50%)" strokeWidth="1.5"/>
    <text x="24" y="32" textAnchor="middle" fontSize="20" fontWeight="bold" fill="hsl(32,55%,35%)" fontFamily="Fredoka">2</text>
    <path d="M32 10 L38 4 L42 8 L36 14 Z" fill="hsl(128,45%,40%)"/>
    <path d="M36 14 L32 10 L28 18 Z" fill="hsl(42,60%,50%)"/>
    <circle cx="14" cy="16" r="1" fill="hsl(32,30%,50%)" opacity="0.5"/>
    <circle cx="14" cy="22" r="1" fill="hsl(32,30%,50%)" opacity="0.5"/>
    <circle cx="14" cy="28" r="1" fill="hsl(32,30%,50%)" opacity="0.5"/>
  </svg>,
  // Balloon
  <svg key="b" viewBox="0 0 48 48" className="w-14 h-14">
    <ellipse cx="24" cy="18" rx="14" ry="16" fill="hsl(198,55%,55%)"/>
    <ellipse cx="19" cy="12" rx="5" ry="3.5" fill="white" opacity="0.2" transform="rotate(-20,19,12)"/>
    <path d="M24 34 L22 38 L26 38 Z" fill="hsl(198,50%,45%)"/>
    <line x1="24" y1="38" x2="24" y2="46" stroke="hsl(32,30%,40%)" strokeWidth="1"/>
    <path d="M22 42 L26 44" stroke="hsl(32,30%,40%)" strokeWidth="0.8"/>
    <text x="24" y="24" textAnchor="middle" fontSize="14" fill="white" fontWeight="bold" fontFamily="Fredoka">5</text>
  </svg>,
  // Monkey
  <svg key="m" viewBox="0 0 48 54" className="w-14 h-14">
    <ellipse cx="24" cy="30" rx="10" ry="12" fill="hsl(30,50%,40%)"/>
    <ellipse cx="24" cy="33" rx="7" ry="8" fill="hsl(30,55%,56%)"/>
    <circle cx="24" cy="14" r="12" fill="hsl(30,50%,42%)"/>
    <circle cx="24" cy="18" r="7.5" fill="hsl(30,55%,58%)"/>
    <circle cx="12" cy="11" r="4.5" fill="hsl(30,50%,42%)"/>
    <circle cx="12" cy="11" r="2.8" fill="hsl(30,55%,58%)"/>
    <circle cx="36" cy="11" r="4.5" fill="hsl(30,50%,42%)"/>
    <circle cx="36" cy="11" r="2.8" fill="hsl(30,55%,58%)"/>
    <circle cx="20" cy="12" r="2.5" fill="hsl(0,0%,15%)"/>
    <circle cx="28" cy="12" r="2.5" fill="hsl(0,0%,15%)"/>
    <circle cx="21" cy="11" r="1" fill="white"/>
    <circle cx="29" cy="11" r="1" fill="white"/>
    <ellipse cx="24" cy="20" rx="2" ry="1.2" fill="hsl(0,0%,18%)"/>
    <path d="M21 23 Q24 26 27 23" stroke="hsl(0,0%,18%)" strokeWidth="1" fill="none"/>
    {/* Arms */}
    <path d="M16 28 Q10 32 9 38" stroke="hsl(30,50%,38%)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M32 28 Q38 32 39 38" stroke="hsl(30,50%,38%)" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    {/* Legs */}
    <ellipse cx="18" cy="42" rx="5" ry="3" fill="hsl(30,50%,38%)"/>
    <ellipse cx="30" cy="42" rx="5" ry="3" fill="hsl(30,50%,38%)"/>
    {/* Tail */}
    <path d="M14 36 Q6 30 8 22" stroke="hsl(30,50%,38%)" strokeWidth="2" fill="none" strokeLinecap="round"/>
  </svg>,
  // Elephant
  <svg key="e" viewBox="0 0 48 48" className="w-14 h-14">
    <ellipse cx="26" cy="24" rx="16" ry="12" fill="hsl(0,0%,65%)"/>
    <circle cx="14" cy="16" r="10" fill="hsl(0,0%,68%)"/>
    <circle cx="14" cy="16" r="7" fill="hsl(0,0%,72%)"/>
    <path d="M6 22 Q2 30 5 36 Q6 38 8 36" stroke="hsl(0,0%,58%)" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
    <circle cx="11" cy="14" r="2.5" fill="hsl(0,0%,15%)"/>
    <circle cx="12" cy="13" r="0.8" fill="white"/>
    <ellipse cx="8" cy="15" rx="4" ry="5" fill="hsl(0,0%,70%)" opacity="0.6"/>
    <path d="M18 36 L18 44 M24 36 L24 44 M30 36 L30 44 M36 36 L36 44" stroke="hsl(0,0%,55%)" strokeWidth="3" strokeLinecap="round"/>
    <path d="M38 22 Q42 18 40 14" stroke="hsl(0,0%,60%)" strokeWidth="1.5" fill="none"/>
  </svg>,
  // Train
  <svg key="tr" viewBox="0 0 48 48" className="w-14 h-14">
    <rect x="2" y="12" width="22" height="20" rx="3" fill="hsl(128,40%,35%)"/>
    <rect x="5" y="15" width="8" height="8" rx="1.5" fill="hsl(198,45%,60%)" opacity="0.7"/>
    <rect x="26" y="16" width="16" height="16" rx="2" fill="hsl(42,50%,75%)" stroke="hsl(32,30%,40%)" strokeWidth="1.5"/>
    <rect x="7" y="28" width="14" height="3" rx="1" fill="hsl(128,35%,28%)"/>
    <circle cx="10" cy="36" r="4" fill="hsl(0,0%,25%)" stroke="hsl(0,0%,35%)" strokeWidth="1"/>
    <circle cx="10" cy="36" r="1.5" fill="hsl(0,0%,40%)"/>
    <circle cx="22" cy="36" r="4" fill="hsl(0,0%,25%)" stroke="hsl(0,0%,35%)" strokeWidth="1"/>
    <circle cx="34" cy="36" r="4" fill="hsl(0,0%,25%)" stroke="hsl(0,0%,35%)" strokeWidth="1"/>
    <rect x="0" y="34" width="48" height="2" rx="1" fill="hsl(0,0%,30%)"/>
    <text x="34" y="28" textAnchor="middle" fontSize="10" fill="hsl(32,30%,40%)" fontWeight="bold" fontFamily="Fredoka">?</text>
  </svg>,
  // Missing stones 
  <svg key="s" viewBox="0 0 56 48" className="w-14 h-14">
    <circle cx="10" cy="24" r="9" fill="hsl(90,25%,45%)" stroke="hsl(90,30%,30%)" strokeWidth="1.5"/>
    <text x="10" y="28" textAnchor="middle" fontSize="11" fill="white" fontWeight="bold" fontFamily="Fredoka">3</text>
    <circle cx="28" cy="24" r="9" fill="hsl(42,30%,85%)" strokeDasharray="3 2" stroke="hsl(32,30%,50%)" strokeWidth="2"/>
    <text x="28" y="28" textAnchor="middle" fontSize="11" fill="hsl(32,30%,50%)" fontWeight="bold" fontFamily="Fredoka">?</text>
    <circle cx="46" cy="24" r="9" fill="hsl(90,25%,45%)" stroke="hsl(90,30%,30%)" strokeWidth="1.5"/>
    <text x="46" y="28" textAnchor="middle" fontSize="11" fill="white" fontWeight="bold" fontFamily="Fredoka">5</text>
  </svg>,
  // Compare 
  <svg key="c" viewBox="0 0 56 48" className="w-14 h-14">
    <rect x="8" y="28" width="5" height="16" rx="1.5" fill="hsl(25,45%,28%)"/>
    <ellipse cx="11" cy="22" rx="11" ry="11" fill="hsl(130,45%,35%)"/>
    <ellipse cx="9" cy="18" rx="6" ry="5" fill="hsl(130,50%,40%)"/>
    <rect x="42" y="28" width="5" height="16" rx="1.5" fill="hsl(25,45%,28%)"/>
    <ellipse cx="45" cy="22" rx="11" ry="11" fill="hsl(130,45%,35%)"/>
    <ellipse cx="47" cy="18" rx="6" ry="5" fill="hsl(130,50%,40%)"/>
    <text x="28" y="32" textAnchor="middle" fontSize="16" fill="hsl(32,55%,35%)" fontWeight="bold" fontFamily="Fredoka">&gt;</text>
    {/* Bananas on trees */}
    <path d="M8 28 Q6 32 7 34" stroke="hsl(48,70%,50%)" strokeWidth="2" fill="none"/>
    <path d="M14 27 Q16 31 15 33" stroke="hsl(48,70%,50%)" strokeWidth="2" fill="none"/>
    <path d="M44 28 Q42 32 43 34" stroke="hsl(48,70%,50%)" strokeWidth="2" fill="none"/>
  </svg>,
  // Number Path 
  <svg key="np" viewBox="0 0 48 48" className="w-14 h-14">
    <path d="M4 38 Q16 28 28 34 Q38 38 44 32" stroke="hsl(30,35%,30%)" strokeWidth="3" fill="none"/>
    <circle cx="10" cy="34" r="5" fill="hsl(42,40%,70%)" stroke="hsl(25,45%,28%)" strokeWidth="1.5"/>
    <text x="10" y="37" textAnchor="middle" fontSize="6" fill="hsl(30,40%,18%)" fontWeight="bold" fontFamily="Fredoka">1</text>
    <circle cx="24" cy="30" r="5" fill="hsl(42,40%,70%)" stroke="hsl(25,45%,28%)" strokeWidth="1.5"/>
    <text x="24" y="33" textAnchor="middle" fontSize="6" fill="hsl(30,40%,18%)" fontWeight="bold" fontFamily="Fredoka">2</text>
    <circle cx="38" cy="32" r="5" fill="hsl(42,40%,70%)" stroke="hsl(25,45%,28%)" strokeWidth="1.5"/>
    <text x="38" y="35" textAnchor="middle" fontSize="6" fill="hsl(30,40%,18%)" fontWeight="bold" fontFamily="Fredoka">3</text>
    {/* Monkey with legs */}
    <circle cx="10" cy="20" r="6" fill="hsl(30,50%,42%)"/>
    <circle cx="10" cy="23" r="3.5" fill="hsl(30,55%,58%)"/>
    <circle cx="8" cy="19" r="1.2" fill="hsl(0,0%,15%)"/>
    <circle cx="12" cy="19" r="1.2" fill="hsl(0,0%,15%)"/>
    <ellipse cx="10" cy="22" rx="1.2" ry="0.7" fill="hsl(0,0%,18%)"/>
    <path d="M7 26 L5 28" stroke="hsl(30,50%,38%)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    <path d="M13 26 L15 28" stroke="hsl(30,50%,38%)" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    {/* Ears */}
    <circle cx="4" cy="18" r="2.5" fill="hsl(30,50%,42%)"/>
    <circle cx="4" cy="18" r="1.5" fill="hsl(30,55%,58%)"/>
    <circle cx="16" cy="18" r="2.5" fill="hsl(30,50%,42%)"/>
    <circle cx="16" cy="18" r="1.5" fill="hsl(30,55%,58%)"/>
  </svg>,
];

const GamesMenu = () => {
  const navigate = useNavigate();

  return (
    <JungleLayout showBack={false}>
      <div className="w-full max-w-4xl relative">
        {/* Corner vines */}
        <svg className="absolute -top-12 -left-6 w-32 h-40 opacity-60 pointer-events-none" viewBox="0 0 100 130">
          <path d="M0 0 Q15 25 8 50 Q2 70 12 90 Q18 105 10 120" stroke="hsl(130,50%,28%)" strokeWidth="3.5" fill="none" />
          <path d="M20 0 Q30 20 22 45 Q16 60 25 80" stroke="hsl(130,45%,32%)" strokeWidth="2.5" fill="none" />
          <ellipse cx="10" cy="35" rx="12" ry="6" fill="hsl(130,50%,36%)" transform="rotate(-25,10,35)" />
          <ellipse cx="5" cy="60" rx="10" ry="5" fill="hsl(130,48%,40%)" transform="rotate(15,5,60)" />
          <ellipse cx="15" cy="85" rx="11" ry="5" fill="hsl(130,52%,34%)" transform="rotate(-20,15,85)" />
          <ellipse cx="22" cy="50" rx="9" ry="4" fill="hsl(130,55%,38%)" transform="rotate(10,22,50)" />
          <ellipse cx="8" cy="105" rx="10" ry="5" fill="hsl(130,48%,36%)" transform="rotate(25,8,105)" />
        </svg>
        <svg className="absolute -top-12 -right-6 w-32 h-40 opacity-60 pointer-events-none" viewBox="0 0 100 130">
          <path d="M100 0 Q85 25 92 50 Q98 70 88 90 Q82 105 90 120" stroke="hsl(130,50%,28%)" strokeWidth="3.5" fill="none" />
          <path d="M80 0 Q70 20 78 45 Q84 60 75 80" stroke="hsl(130,45%,32%)" strokeWidth="2.5" fill="none" />
          <ellipse cx="90" cy="35" rx="12" ry="6" fill="hsl(130,50%,36%)" transform="rotate(25,90,35)" />
          <ellipse cx="95" cy="60" rx="10" ry="5" fill="hsl(130,48%,40%)" transform="rotate(-15,95,60)" />
          <ellipse cx="85" cy="85" rx="11" ry="5" fill="hsl(130,52%,34%)" transform="rotate(20,85,85)" />
          <ellipse cx="78" cy="50" rx="9" ry="4" fill="hsl(130,55%,38%)" transform="rotate(-10,78,50)" />
          <ellipse cx="92" cy="105" rx="10" ry="5" fill="hsl(130,48%,36%)" transform="rotate(-25,92,105)" />
        </svg>

        <div className="wooden-sign text-2xl md:text-3xl mb-8 mx-auto w-fit opacity-0 animate-fade-in-up">
          Choose a Game
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {games.map((game, i) => (
            <div
              key={game.path}
              onClick={() => navigate(game.path)}
              className={`game-card flex flex-col items-center text-center relative overflow-hidden opacity-0 animate-fade-in-up stagger-${Math.min(i + 1, 8)}`}
            >
              <BearPaw className="w-20 h-20 text-primary absolute -bottom-2 -right-2" />
              <div className="relative z-10">
                <div className="mb-3">{gameIcons[i]}</div>
                <div className="font-bold text-sm md:text-base text-card-foreground">{game.name}</div>
                <div className="text-xs text-muted-foreground mt-1">{game.desc}</div>
              </div>
            </div>
          ))}
          <div
            onClick={() => navigate('/')}
            className="game-card flex flex-col items-center justify-center text-center opacity-0 animate-fade-in-up stagger-8"
          >
            <svg className="w-14 h-14 text-card-foreground mb-2" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M6 24 L24 8 L42 24" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 22 V40 H20 V32 H28 V40 H36 V22" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div className="font-bold text-sm text-card-foreground">Home</div>
          </div>
        </div>
      </div>
    </JungleLayout>
  );
};

export default GamesMenu;