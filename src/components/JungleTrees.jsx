const JungleTrees = () => {
  return (
    <>
      {/* Left tree */}
      <svg className="absolute bottom-0 left-0 w-48 h-[420px] pointer-events-none" viewBox="0 0 180 400" preserveAspectRatio="none">
        <defs>
          {/*  gradient for trunk bottom */}
          <linearGradient id="treeFadeLeft" x1="0%" y1="90%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(25,45%,22%)" stopOpacity="0.98" />
            <stop offset="70%" stopColor="hsl(25,45%,22%)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="hsl(90,28%,22%)" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        
        {/* Tree trunk with very soft fade at bottom */}
        <rect x="65" y="140" width="35" height="260" fill="url(#treeFadeLeft)" rx="6" />
        
        {/* Almost invisible blending overlay */}
        <rect x="65" y="380" width="35" height="20" fill="hsl(90,28%,22%)" fillOpacity="0.15" />
        
        <line x1="72" y1="180" x2="72" y2="220" stroke="hsl(25,35%,18%)" strokeWidth="1.5" opacity="0.3" />
        <line x1="85" y1="200" x2="85" y2="260" stroke="hsl(25,35%,18%)" strokeWidth="1" opacity="0.2" />
        
        {/* Tree foliage */}
        <ellipse cx="82" cy="100" rx="72" ry="85" fill="hsl(130,42%,30%)" />
        <ellipse cx="60" cy="75" rx="48" ry="55" fill="hsl(130,48%,36%)" />
        <ellipse cx="100" cy="60" rx="35" ry="40" fill="hsl(130,52%,40%)" />
        <ellipse cx="40" cy="110" rx="25" ry="20" fill="hsl(130,45%,33%)" />
        
        {/* Climbing vine */}
        <path d="M90 380 Q70 340 95 300 Q120 260 80 220 Q60 190 85 160" stroke="hsl(130,50%,28%)" strokeWidth="4" fill="none" className="origin-bottom animate-sway-slow" />
        <ellipse cx="95" cy="290" rx="12" ry="7" fill="hsl(130,55%,38%)" transform="rotate(-20,95,290)" />
        <ellipse cx="75" cy="240" rx="10" ry="6" fill="hsl(130,50%,42%)" transform="rotate(15,75,240)" />
        <ellipse cx="90" cy="190" rx="11" ry="6" fill="hsl(130,55%,35%)" transform="rotate(-25,90,190)" />
        
        {/* Bird sitting on branch */}
        <g transform="translate(110,85)">
          <line x1="0" y1="8" x2="30" y2="5" stroke="hsl(25,40%,20%)" strokeWidth="3" />
          <ellipse cx="18" cy="0" rx="8" ry="6" fill="hsl(198,45%,40%)" />
          <circle cx="22" cy="-3" r="4.5" fill="hsl(198,40%,45%)" />
          <circle cx="24" cy="-4" r="2" fill="white" />
          <circle cx="24.5" cy="-4" r="1.2" fill="hsl(0,0%,12%)" />
          <path d="M26 -3 L32 -4 L26 -1 Z" fill="hsl(42,60%,45%)" />
          <ellipse cx="12" cy="2" rx="5" ry="4" fill="hsl(198,40%,35%)" transform="rotate(-10,12,2)" />
          <path d="M16 6 L15 10 M20 6 L19 10" stroke="hsl(32,40%,30%)" strokeWidth="1.2" fill="none" />
        </g>
      </svg>

      {/* Right tree - with subtle blending */}
      <svg className="absolute bottom-0 right-0 w-48 h-[420px] pointer-events-none" viewBox="0 0 180 400" preserveAspectRatio="none">
        <defs>
          {/* Very subtle gradient for trunk bottom */}
          <linearGradient id="treeFadeRight" x1="0%" y1="90%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(25,45%,22%)" stopOpacity="0.98" />
            <stop offset="70%" stopColor="hsl(25,45%,22%)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="hsl(90,28%,22%)" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        
        {/* Tree trunk with very soft fade at bottom */}
        <rect x="80" y="140" width="35" height="260" fill="url(#treeFadeRight)" rx="6" />
        
        {/* Almost invisible blending overlay */}
        <rect x="80" y="380" width="35" height="20" fill="hsl(90,28%,22%)" fillOpacity="0.15" />
        
        <line x1="90" y1="170" x2="90" y2="230" stroke="hsl(25,35%,18%)" strokeWidth="1.5" opacity="0.3" />
        <line x1="100" y1="250" x2="100" y2="320" stroke="hsl(25,35%,18%)" strokeWidth="1" opacity="0.2" />
        
        {/* Tree foliage */}
        <ellipse cx="98" cy="100" rx="72" ry="85" fill="hsl(130,42%,30%)" />
        <ellipse cx="120" cy="75" rx="48" ry="55" fill="hsl(130,48%,36%)" />
        <ellipse cx="80" cy="60" rx="35" ry="40" fill="hsl(130,52%,40%)" />
        <ellipse cx="140" cy="110" rx="25" ry="20" fill="hsl(130,45%,33%)" />
        
        {/* Climbing vine */}
        <path d="M85 380 Q110 330 80 280 Q55 240 100 200 Q120 170 95 150" stroke="hsl(130,50%,28%)" strokeWidth="4" fill="none" className="origin-bottom animate-sway" />
        <ellipse cx="80" cy="300" rx="11" ry="6" fill="hsl(130,55%,38%)" transform="rotate(20,80,300)" />
        <ellipse cx="105" cy="250" rx="10" ry="6" fill="hsl(130,50%,42%)" transform="rotate(-15,105,250)" />
        <ellipse cx="88" cy="210" rx="9" ry="5" fill="hsl(130,48%,38%)" transform="rotate(25,88,210)" />
        
        {/* Parrot */}
        <g transform="translate(45,85)" className="origin-center animate-sway-slow">
          <ellipse cx="0" cy="0" rx="8" ry="10" fill="hsl(128,55%,45%)" />
          <circle cx="0" cy="-8" r="6" fill="hsl(128,50%,50%)" />
          <path d="M6 -8 L12 -10 L6 -6 Z" fill="hsl(42,70%,50%)" />
          <circle cx="-2" cy="-9" r="2" fill="white" />
          <circle cx="-1.5" cy="-9" r="1.2" fill="hsl(0,0%,15%)" />
          <path d="M-6 5 L-8 18 M2 5 L4 18" stroke="hsl(128,40%,35%)" strokeWidth="2" fill="none" />
          <ellipse cx="-6" cy="0" rx="5" ry="7" fill="hsl(198,55%,52%)" transform="rotate(15,-6,0)" />
        </g>
        
        {/* Sloth hanging */}
        <g transform="translate(120,160)" opacity="0.8">
          <ellipse cx="0" cy="8" rx="8" ry="6" fill="hsl(30,30%,45%)" />
          <circle cx="0" cy="0" r="6" fill="hsl(30,35%,50%)" />
          <circle cx="-2" cy="-1" r="1.5" fill="hsl(0,0%,15%)" />
          <circle cx="4" cy="-1" r="1.5" fill="hsl(0,0%,15%)" />
          <path d="M-2 3 Q1 5 4 3" stroke="hsl(0,0%,20%)" strokeWidth="0.8" fill="none" />
          <path d="M-6 4 Q-10 -2 -8 -6" stroke="hsl(30,30%,42%)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M6 4 Q10 -2 8 -6" stroke="hsl(30,30%,42%)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </>
  );
};

export default JungleTrees;