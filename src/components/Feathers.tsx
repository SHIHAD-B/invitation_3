/**
 * Soft feathers drifting down the hero, forever. Pure CSS animation.
 * Values are fixed (not random) so server and client render the same markup.
 * Negative delays scatter the feathers across the section from the first frame.
 */
const FEATHERS = [
  // left (%), width (px), fall (s), delay (s), sway (px), swing (deg), tilt (deg), opacity
  { left: 4, w: 22, fall: 15, delay: -3, amp: 26, rot: 28, tilt: -20, o: 0.85 },
  { left: 12, w: 14, fall: 19, delay: -11, amp: 18, rot: 34, tilt: 25, o: 0.6 },
  { left: 21, w: 28, fall: 17, delay: -7, amp: 34, rot: 24, tilt: 10, o: 0.9 },
  { left: 30, w: 16, fall: 21, delay: -15, amp: 22, rot: 38, tilt: -35, o: 0.65 },
  { left: 39, w: 20, fall: 16, delay: -1, amp: 30, rot: 30, tilt: 18, o: 0.8 },
  { left: 47, w: 13, fall: 22, delay: -18, amp: 16, rot: 40, tilt: -12, o: 0.55 },
  { left: 55, w: 26, fall: 18, delay: -9, amp: 36, rot: 26, tilt: 30, o: 0.9 },
  { left: 63, w: 17, fall: 20, delay: -5, amp: 24, rot: 36, tilt: -28, o: 0.65 },
  { left: 71, w: 24, fall: 16, delay: -13, amp: 28, rot: 30, tilt: 8, o: 0.85 },
  { left: 79, w: 15, fall: 23, delay: -20, amp: 20, rot: 42, tilt: -18, o: 0.55 },
  { left: 87, w: 27, fall: 17, delay: -6, amp: 32, rot: 25, tilt: 22, o: 0.9 },
  { left: 94, w: 18, fall: 19, delay: -14, amp: 22, rot: 34, tilt: -30, o: 0.7 },
  { left: 17, w: 12, fall: 24, delay: -21, amp: 14, rot: 44, tilt: 14, o: 0.5 },
  { left: 68, w: 12, fall: 25, delay: -2, amp: 14, rot: 44, tilt: -8, o: 0.5 },
];

function FeatherShape() {
  return (
    <svg viewBox="0 0 40 120" aria-hidden="true" focusable="false">
      <path
        className="feather__vane"
        d="M20 3 C35 24 37 62 22 106 C20.8 109.5 19.2 109.5 18 106 C3 62 5 24 20 3 Z"
      />
      <path
        className="feather__barbs"
        d="M20 22 L31 12 M20 22 L9 12 M20 38 L34 25 M20 38 L6 25 M20 54 L35 40 M20 54 L5 40 M20 70 L33 57 M20 70 L7 57 M20 86 L29 75 M20 86 L11 75"
      />
      <path className="feather__quill" d="M20 5 L20 118" />
    </svg>
  );
}

export default function Feathers() {
  return (
    <div className="feathers" aria-hidden="true">
      {FEATHERS.map((f, i) => (
        <span
          key={i}
          className="feather"
          style={
            {
              left: `${f.left}%`,
              "--w": `${f.w}px`,
              "--fall": `${f.fall}s`,
              "--delay": `${f.delay}s`,
              "--amp": `${f.amp}px`,
              "--rot": `${f.rot}deg`,
              "--tilt": `${f.tilt}deg`,
              "--o": f.o,
              "--sway": `${3.2 + (i % 4) * 0.7}s`,
            } as React.CSSProperties
          }
        >
          <span className="feather__sway">
            <FeatherShape />
          </span>
        </span>
      ))}
    </div>
  );
}
