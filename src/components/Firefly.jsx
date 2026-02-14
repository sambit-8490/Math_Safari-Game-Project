const Firefly = ({ x, y, delay }) => (
  <div
    className="absolute w-2 h-2 rounded-full animate-twinkle pointer-events-none"
    style={{
      left: x, top: y, animationDelay: delay,
      background: 'radial-gradient(circle, hsl(60,80%,70%) 0%, transparent 70%)',
      boxShadow: '0 0 6px 2px hsl(60,80%,60%)',
    }}
  />
);

export default Firefly;