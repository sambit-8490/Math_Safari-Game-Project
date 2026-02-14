
const FlyingButterfly = ({ x, y, delay, hue }) => (
  <div
    className="absolute pointer-events-none animate-butterfly-fly"
    style={{ left: x, top: y, animationDelay: delay }}
  >
    <svg width="28" height="22" viewBox="0 0 28 22">
      <g>
        <ellipse cx="8" cy="8" rx="7" ry="6" fill={`hsl(${hue},55%,60%)`} opacity="0.75">
          <animateTransform attributeName="transform" type="scale" values="1 1;1 0.4;1 1" dur="0.35s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="20" cy="8" rx="7" ry="6" fill={`hsl(${hue},55%,60%)`} opacity="0.75">
          <animateTransform attributeName="transform" type="scale" values="1 1;1 0.4;1 1" dur="0.35s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="8" cy="14" rx="5" ry="5" fill={`hsl(${hue + 20},45%,55%)`} opacity="0.6">
          <animateTransform attributeName="transform" type="scale" values="1 1;1 0.5;1 1" dur="0.35s" repeatCount="indefinite" />
        </ellipse>
        <ellipse cx="20" cy="14" rx="5" ry="5" fill={`hsl(${hue + 20},45%,55%)`} opacity="0.6">
          <animateTransform attributeName="transform" type="scale" values="1 1;1 0.5;1 1" dur="0.35s" repeatCount="indefinite" />
        </ellipse>
        <line x1="14" y1="4" x2="14" y2="18" stroke="hsl(0,0%,25%)" strokeWidth="1" />
        <line x1="14" y1="4" x2="10" y2="0" stroke="hsl(0,0%,30%)" strokeWidth="0.5" />
        <line x1="14" y1="4" x2="18" y2="0" stroke="hsl(0,0%,30%)" strokeWidth="0.5" />
      </g>
    </svg>
  </div>
);

export default FlyingButterfly;