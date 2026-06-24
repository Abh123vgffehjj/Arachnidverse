// client/src/components/WebBackground.jsx
// Decorative SVG "spider web" pattern used as a section background accent.
// Purely original geometric line art — no copyrighted imagery.

const WebBackground = ({ className = '' }) => (
  <svg
    className={`pointer-events-none absolute inset-0 w-full h-full opacity-10 ${className}`}
    viewBox="0 0 800 400"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {[...Array(6)].map((_, i) => (
      <line
        key={`radial-${i}`}
        x1="400"
        y1="0"
        x2={400 + 380 * Math.cos((i * Math.PI) / 3)}
        y2={200 + 380 * Math.sin((i * Math.PI) / 3)}
        stroke="#FCA311"
        strokeWidth="1"
      />
    ))}
    {[80, 160, 240, 320].map((r) => (
      <circle key={r} cx="400" cy="200" r={r} stroke="#C1121F" strokeWidth="1" fill="none" />
    ))}
  </svg>
);

export default WebBackground;
