import { useNavigate } from "react-router-dom";
import Firefly from "./components/Firefly";
import FlyingCrow from "./components/FlyingCrow";
import FlyingButterfly from "./components/FlyingButterfly";
import Flower from "./components/Flower";
import JungleTrees from "./components/JungleTrees";


const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen jungle-bg relative overflow-hidden flex flex-col items-center justify-center">
        
      {/* Sky clouds */}
      <svg className="absolute top-6 left-[10%] w-28 h-14 opacity-40 pointer-events-none animate-sway-slow" viewBox="0 0 120 50">
        <ellipse cx="60" cy="30" rx="50" ry="18" fill="white" />
        <ellipse cx="40" cy="22" rx="30" ry="14" fill="white" />
        <ellipse cx="80" cy="24" rx="28" ry="12" fill="white" />
      </svg>
      <svg className="absolute top-12 right-[15%] w-20 h-10 opacity-40 pointer-events-none animate-sway" viewBox="0 0 100 40">
        <ellipse cx="50" cy="25" rx="40" ry="14" fill="white" />
        <ellipse cx="35" cy="18" rx="25" ry="10" fill="white" />
      </svg>
      <svg className="absolute top-20 left-[45%] w-24 h-12 opacity-40 pointer-events-none animate-sway-slow" viewBox="0 0 100 40" style={{ animationDelay: '2s' }}>
        <ellipse cx="50" cy="25" rx="42" ry="15" fill="white" />
        <ellipse cx="30" cy="18" rx="22" ry="11" fill="white" />
        <ellipse cx="70" cy="20" rx="20" ry="10" fill="white" />
      </svg>
      
      {/* Fireflies */}
      <Firefly x="15%" y="40%" delay="0s" />
      <Firefly x="80%" y="35%" delay="1.2s" />
      <Firefly x="60%" y="55%" delay="2.5s" />
      <Firefly x="25%" y="65%" delay="0.7s" />
      <Firefly x="75%" y="60%" delay="1.8s" />
      <Firefly x="45%" y="48%" delay="3.2s" />

      {/* 2 crows flying */}
      <FlyingCrow delay="0s" top="9%" />
      <FlyingCrow delay="3s" top="15%" reverse />

      {/* Butterflies near trees */}
      <FlyingButterfly x="5%" y="30%" delay="0s" hue={198} />
      <FlyingButterfly x="10%" y="20%" delay="2s" hue={320} />
      <FlyingButterfly x="75%" y="25%" delay="1s" hue={280} />
      <FlyingButterfly x="80%" y="35%" delay="3s" hue={48} />

      <JungleTrees />    

      {/* Ground with grass */}
      <div className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none" style={{ background: 'linear-gradient(0deg, hsl(90,28%,22%) 0%, hsl(90,25%,28%) 40%, hsl(90,22%,32%) 70%, transparent 100%)' }} />
      <svg className="absolute bottom-0 left-0 right-0 h-10 w-full pointer-events-none" viewBox="0 0 400 30" preserveAspectRatio="none">
        {[20,50,80,110,145,180,210,250,280,310,340,370].map((x, i) => (
          <g key={i}>
            <path d={`M${x} 30 Q${x-3} 18 ${x-5} 8`} stroke="hsl(130,40%,30%)" strokeWidth="2" fill="none" />
            <path d={`M${x} 30 Q${x+2} 15 ${x+6} 5`} stroke="hsl(130,45%,35%)" strokeWidth="1.5" fill="none" />
            <path d={`M${x} 30 Q${x+5} 20 ${x+3} 10`} stroke="hsl(130,38%,28%)" strokeWidth="1.5" fill="none" />
          </g>
        ))}
      </svg>


      {/* Many flowers in the grass */}
      <Flower x={3} hue={48} size={28} />
      <Flower x={7} hue={340} size={22} />
      <Flower x={11} hue={280} size={26} />
      <Flower x={15} hue={198} size={24} />
      <Flower x={19} hue={48} size={20} />
      <Flower x={23} hue={320} size={27} />
      <Flower x={27} hue={42} size={22} />
      <Flower x={31} hue={198} size={25} />
      <Flower x={35} hue={280} size={23} />
      <Flower x={39} hue={340} size={26} />
      <Flower x={43} hue={48} size={21} />
      <Flower x={47} hue={198} size={28} />
      <Flower x={51} hue={320} size={24} />
      <Flower x={55} hue={48} size={22} />
      <Flower x={59} hue={280} size={26} />
      <Flower x={63} hue={340} size={20} />
      <Flower x={67} hue={48} size={27} />
      <Flower x={71} hue={198} size={23} />
      <Flower x={75} hue={320} size={25} />
      <Flower x={79} hue={42} size={22} />
      <Flower x={83} hue={280} size={28} />
      <Flower x={87} hue={48} size={24} />
      <Flower x={91} hue={340} size={22} />
      <Flower x={95} hue={198} size={26} />


      <div className="relative z-10 text-center">
      {/* Animals on top - owl, toucan, squirrel */}
        <div className="flex items-end justify-center gap-6 mb-0 opacity-0 animate-fade-in-up">
          {/* 1 */}
          <svg className="w-12 h-12 animate-bounce-gentle" style={{ animationDelay: '0.2s' }} viewBox="0 0 48 48">
            <ellipse cx="24" cy="28" rx="12" ry="14" fill="hsl(30,30%,35%)" />
            <ellipse cx="24" cy="30" rx="9" ry="10" fill="hsl(30,35%,45%)" />
            <path d="M14 16 L10 8 L18 14" fill="hsl(30,30%,35%)" />
            <path d="M34 16 L38 8 L30 14" fill="hsl(30,30%,35%)" />
            <circle cx="18" cy="22" r="5" fill="white" />
            <circle cx="30" cy="22" r="5" fill="white" />
            <circle cx="18" cy="22" r="3" fill="hsl(42,60%,40%)" />
            <circle cx="30" cy="22" r="3" fill="hsl(42,60%,40%)" />
            <circle cx="18" cy="22" r="1.5" fill="hsl(0,0%,10%)" />
            <circle cx="30" cy="22" r="1.5" fill="hsl(0,0%,10%)" />
            <path d="M22 27 L24 31 L26 27" fill="hsl(32,60%,45%)" />
            <path d="M18 42 L14 46 M18 42 L18 46 M18 42 L22 46" stroke="hsl(32,45%,35%)" strokeWidth="1.5" fill="none" />
            <path d="M30 42 L26 46 M30 42 L30 46 M30 42 L34 46" stroke="hsl(32,45%,35%)" strokeWidth="1.5" fill="none" />
          </svg>
          {/* 2 */}
          <svg className="w-11 h-11 animate-bounce-gentle" style={{ animationDelay: '0.8s' }} viewBox="0 0 44 44">
            <ellipse cx="22" cy="26" rx="9" ry="12" fill="hsl(0,0%,15%)" />
            <ellipse cx="22" cy="28" rx="6" ry="7" fill="hsl(0,0%,20%)" />
            <circle cx="22" cy="14" r="8" fill="hsl(0,0%,15%)" />
            <circle cx="18" cy="12" r="2.5" fill="white" />
            <circle cx="18.5" cy="12" r="1.5" fill="hsl(0,0%,10%)" />
            <path d="M26 14 L40 12 L38 18 Z" fill="hsl(32,70%,50%)" />
            <path d="M26 14 L38 16 L38 18 Z" fill="hsl(25,65%,40%)" />
            <ellipse cx="22" cy="30" rx="4" ry="3" fill="hsl(42,70%,55%)" />
            <path d="M18 38 L16 42 M26 38 L28 42" stroke="hsl(32,45%,30%)" strokeWidth="1.5" fill="none" />
          </svg>
          {/* 3 */}
          <svg className="w-11 h-11 animate-bounce-gentle" style={{ animationDelay: '0.5s' }} viewBox="0 0 44 44">
            <ellipse cx="22" cy="28" rx="8" ry="10" fill="hsl(25,45%,40%)" />
            <ellipse cx="22" cy="30" rx="5" ry="6" fill="hsl(25,50%,55%)" />
            <circle cx="22" cy="16" r="8" fill="hsl(25,45%,42%)" />
            <circle cx="22" cy="18" r="5" fill="hsl(25,50%,58%)" />
            <path d="M15 12 L12 5 L18 10" fill="hsl(25,45%,42%)" />
            <path d="M29 12 L32 5 L26 10" fill="hsl(25,45%,42%)" />
            <circle cx="19" cy="15" r="2" fill="hsl(0,0%,12%)" />
            <circle cx="25" cy="15" r="2" fill="hsl(0,0%,12%)" />
            <circle cx="19.5" cy="14.5" r="0.8" fill="white" />
            <circle cx="25.5" cy="14.5" r="0.8" fill="white" />
            <circle cx="22" cy="19" r="1.2" fill="hsl(0,0%,15%)" />
            <path d="M30 28 Q40 20 38 12 Q36 8 32 12 Q34 18 28 24" fill="hsl(25,45%,38%)" />
            <ellipse cx="18" cy="38" rx="4" ry="2.5" fill="hsl(25,40%,35%)" />
            <ellipse cx="26" cy="38" rx="4" ry="2.5" fill="hsl(25,40%,35%)" />
          </svg>
        </div>

        {/*title */}
        <div className="wooden-sign text-3xl md:text-5xl px-8 md:px-16 py-6 leading-tight opacity-0 animate-fade-in-up stagger-1">
          Jungle Math<br />Adventure
        </div>

        {/* Frog below sign */}
        <svg className="mx-auto my-4 w-20 h-20 opacity-0 animate-fade-in-up stagger-2" viewBox="0 0 80 80">
            <ellipse cx="40" cy="50" rx="22" ry="18" fill="hsl(128,55%,38%)" />
            <ellipse cx="40" cy="54" rx="15" ry="11" fill="hsl(128,45%,52%)" />
            <circle cx="28" cy="32" r="8" fill="hsl(128,50%,42%)" />
            <circle cx="52" cy="32" r="8" fill="hsl(128,50%,42%)" />
            <circle cx="28" cy="30" r="4" fill="hsl(0,0%,15%)" />
            <circle cx="52" cy="30" r="4" fill="hsl(0,0%,15%)" />
            <circle cx="29.5" cy="29" r="1.5" fill="white" />
            <circle cx="53.5" cy="29" r="1.5" fill="white" />
            <path d="M30 55 Q40 62 50 55" stroke="hsl(0,0%,18%)" strokeWidth="1.5" fill="none" />

            {/* Legs - same green as face */}
            <ellipse cx="22" cy="65" rx="8" ry="4" fill="hsl(128,55%,38%)" />
            <ellipse cx="58" cy="65" rx="8" ry="4" fill="hsl(128,55%,38%)" />
            <path d="M20 56 Q10 62 14 70 Q18 74 24 68" fill="hsl(128,55%,38%)" />
            <path d="M60 56 Q70 62 66 70 Q62 74 56 68" fill="hsl(128,55%,38%)" />
        </svg>


        <button onClick={() => navigate('/games')} className="wooden-btn text-xl md:text-2xl opacity-0 animate-fade-in-up stagger-3">
          Start Playing
        </button>
      </div>
    </div>

    
  );
};

export default Index;