import { useNavigate } from "react-router-dom";

const JungleLayout = ({ children, title, showBack = true }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen jungle-bg relative overflow-hidden">
      {/* Left climbing vine */}
      <svg className="absolute top-0 left-0 w-32 h-80 opacity-60 pointer-events-none" viewBox="0 0 120 300">
        <path d="M90 0 Q30 50 60 100 Q90 150 40 200 Q10 240 50 280" stroke="hsl(130,50%,28%)" strokeWidth="5" fill="none" className="origin-top animate-sway-slow" />
        <ellipse cx="45" cy="65" rx="16" ry="8" fill="hsl(130,50%,36%)" transform="rotate(-25,45,65)" />
        <ellipse cx="70" cy="130" rx="14" ry="7" fill="hsl(130,48%,40%)" transform="rotate(20,70,130)" />
        <ellipse cx="35" cy="195" rx="15" ry="7" fill="hsl(130,55%,34%)" transform="rotate(-18,35,195)" />
        <ellipse cx="55" cy="250" rx="12" ry="6" fill="hsl(130,45%,38%)" transform="rotate(12,55,250)" />
        {/* Small chameleon */}
        <g transform="translate(55,155)" opacity="0.7">
          <ellipse cx="0" cy="0" rx="8" ry="5" fill="hsl(128,45%,42%)" />
          <circle cx="8" cy="-2" r="3" fill="hsl(128,40%,45%)" />
          <circle cx="10" cy="-3" r="1.5" fill="hsl(0,0%,15%)" />
          <path d="M-8 2 Q-14 -2 -12 4" stroke="hsl(128,50%,35%)" strokeWidth="2" fill="none" />
        </g>
      </svg>

      {/* Right climbing vine */}
      <svg className="absolute top-0 right-0 w-32 h-80 opacity-60 pointer-events-none" viewBox="0 0 120 300">
        <path d="M30 0 Q90 50 60 100 Q30 150 80 200 Q110 240 70 280" stroke="hsl(130,50%,28%)" strokeWidth="5" fill="none" className="origin-top animate-sway" />
        <ellipse cx="75" cy="65" rx="16" ry="8" fill="hsl(130,50%,36%)" transform="rotate(25,75,65)" />
        <ellipse cx="50" cy="130" rx="14" ry="7" fill="hsl(130,48%,40%)" transform="rotate(-20,50,130)" />
        <ellipse cx="85" cy="195" rx="15" ry="7" fill="hsl(130,55%,34%)" transform="rotate(18,85,195)" />
        {/* Small frog */}
        <g transform="translate(60,240)" opacity="0.6">
          <ellipse cx="0" cy="0" rx="7" ry="5" fill="hsl(128,55%,40%)" />
          <circle cx="-4" cy="-4" r="2.5" fill="hsl(128,50%,45%)" />
          <circle cx="4" cy="-4" r="2.5" fill="hsl(128,50%,45%)" />
          <circle cx="-4" cy="-5" r="1.2" fill="hsl(0,0%,15%)" />
          <circle cx="4" cy="-5" r="1.2" fill="hsl(0,0%,15%)" />
        </g>
      </svg>

      {/* No grass in game areas */}

      {/* Firefly dots */}
      <div className="absolute w-1.5 h-1.5 rounded-full animate-twinkle pointer-events-none" style={{ left: '8%', top: '30%', background: 'hsl(60,80%,70%)', boxShadow: '0 0 4px 1px hsl(60,80%,60%)', animationDelay: '0.5s' }} />
      <div className="absolute w-1.5 h-1.5 rounded-full animate-twinkle pointer-events-none" style={{ left: '92%', top: '25%', background: 'hsl(60,80%,70%)', boxShadow: '0 0 4px 1px hsl(60,80%,60%)', animationDelay: '1.5s' }} />

      <div className="relative z-10 min-h-screen flex flex-col">
        {(showBack || title) && (
          <div className="flex items-center gap-4 p-4 opacity-0 animate-fade-in-up">
            {showBack && (
              <button onClick={() => navigate('/games')} className="wooden-btn text-base px-4 py-2">
                ← Back
              </button>
            )}
            {title && <h1 className="text-2xl md:text-3xl font-bold text-primary-foreground drop-shadow-lg">{title}</h1>}
          </div>
        )}
        <div className="flex-1 flex items-center justify-center p-4">
          {children}
        </div>
      </div>
    </div>
  );
};

export default JungleLayout;