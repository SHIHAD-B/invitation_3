/** One gold band, drawn in a 200x200 box (centre 100,100). */
function Band() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      <circle
        cx="100"
        cy="100"
        r="80"
        fill="none"
        stroke="url(#ring-gold)"
        strokeWidth="15"
      />
      <circle className="ring__edge" cx="100" cy="100" r="87.5" fill="none" />
      <circle className="ring__edge" cx="100" cy="100" r="72.5" fill="none" />
      <circle
        className="ring__shine"
        cx="100"
        cy="100"
        r="82"
        fill="none"
        strokeDasharray="150 600"
        strokeLinecap="round"
        transform="rotate(-150 100 100)"
      />
    </svg>
  );
}

// angle (deg) and distance (rem) of the sparks thrown out when the rings meet
const SPARKS = [
  { a: -90, r: 5.2 },
  { a: -50, r: 4.6 },
  { a: -10, r: 5.4 },
  { a: 30, r: 4.4 },
  { a: 90, r: 5.2 },
  { a: 130, r: 4.6 },
  { a: 170, r: 5.4 },
  { a: 210, r: 4.4 },
];

/**
 * Two interlocking gold rings. `--in` (1 -> 0) slides them in from the two
 * sides, `--flash` lights the moment they meet and `--rise` carries the pair
 * up into an emblem. All three are written by <Union /> while scrolling.
 *
 * The rings overlap at two points. The left ring is drawn under the right one
 * everywhere except at the top crossing, where a clipped copy ("--lo") sits on
 * top, so the pair reads as linked.
 */
export default function Rings() {
  return (
    <div className="rings" aria-hidden="true">
      <svg
        className="rings__defs"
        width="0"
        height="0"
        focusable="false"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="ring-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: "var(--gold-light)" }} />
            <stop offset="0.24" style={{ stopColor: "var(--gold-glint)" }} />
            <stop offset="0.48" style={{ stopColor: "var(--gold-deep)" }} />
            <stop offset="0.7" style={{ stopColor: "var(--gold)" }} />
            <stop offset="1" style={{ stopColor: "var(--gold-light)" }} />
          </linearGradient>
        </defs>
      </svg>

      <span className="rings__glow" />

      <div className="rings__ring rings__ring--l">
        <Band />
      </div>
      <div className="rings__ring rings__ring--r">
        <Band />
      </div>
      <div className="rings__ring rings__ring--l rings__ring--lo">
        <Band />
      </div>

      {SPARKS.map((s) => (
        <span
          key={s.a}
          className="rings__spark"
          style={{ "--a": `${s.a}deg`, "--r": `${s.r}rem` } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
