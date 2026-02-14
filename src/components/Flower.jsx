const Flower = ({ x, hue, size }) => (
  <svg
    className="absolute bottom-0 pointer-events-none animate-sway-slow"
    style={{ left: `${x}%`, width: `${size}px`, height: `${size + 10}px`, animationDelay: `${x * 0.05}s` }}
    viewBox="0 0 24 34"
  >
    <line x1="12" y1="16" x2="12" y2="34" stroke="hsl(130,40%,30%)" strokeWidth="2" />
    <ellipse cx="8" cy="28" rx="5" ry="3" fill="hsl(130,45%,35%)" transform="rotate(-30,8,28)" />
    {[0, 60, 120, 180, 240, 300].map((angle, i) => (
      <circle
        key={i}
        cx={12 + Math.cos((angle * Math.PI) / 180) * 5}
        cy={10 + Math.sin((angle * Math.PI) / 180) * 5}
        r="3.5"
        fill={`hsl(${hue},${55 + i * 3}%,${62 + i * 2}%)`}
      />
    ))}
    <circle cx="12" cy="10" r="3" fill={`hsl(${hue + 15},70%,55%)`} />
  </svg>
);

export default Flower;