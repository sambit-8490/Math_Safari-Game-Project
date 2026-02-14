const FlyingCrow = ({ delay, top, reverse }) => (
  <div
    className={`absolute pointer-events-none ${
      reverse ? "animate-fly-across-reverse" : "animate-fly-across"
    }`}
    style={{ top, animationDelay: delay, animationDuration: "14s" }}
  >
    <svg width="34" height="20" viewBox="0 0 34 20">
      <path
        d="M0 10 Q8 1 17 9 Q26 1 34 10"
        stroke="hsl(0,0%,18%)"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

export default FlyingCrow;
