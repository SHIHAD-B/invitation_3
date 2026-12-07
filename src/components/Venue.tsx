"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { VENUE } from "@/lib/event";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/** Road: a winding S-curve, top to bottom, in the 300 x 540 scene. */
const ROAD =
  "M150 0 C150 60 60 60 62 140 C64 220 238 210 238 295 C238 380 62 370 64 450 C65 485 150 460 150 500";
const SCENE_W = 300;
const SCENE_H = 540;
/** Box around the car drawing (incl. beams and shadow), in scene units. */
const CAR_W = 50;
const CAR_H = 100;

/** Where on screen (fraction of the viewport height) the car is held. */
const CAR_LINE = 0.55;

const coords = `${VENUE.lat},${VENUE.lng}`;
const label = encodeURIComponent(VENUE.label);
// the pin sits on the exact coordinates and carries the venue's name
const MAP_EMBED = `https://www.google.com/maps?q=${coords}(${label})&z=16&output=embed`;
const GOOGLE_DIRECTIONS = `https://www.google.com/maps/dir/?api=1&destination=${coords}`;
const APPLE_DIRECTIONS = `https://maps.apple.com/?daddr=${coords}&q=${label}&dirflg=d`;

const noopSubscribe = () => () => {};

/** Apple devices (iPhone, iPad incl. iPadOS, Mac) get Apple Maps. */
function isApple() {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/i.test(ua)) return true;
  // iPadOS and macOS report as "Macintosh"
  return /Macintosh|Mac OS X/i.test(ua);
}

/**
 * Link to turn-by-turn directions in the native maps app:
 * Apple Maps on Apple devices, Google Maps everywhere else
 * (on Android the Google Maps link opens the Google Maps app).
 * The server renders the Google link; it is swapped after hydration.
 */
function DirectionsButton() {
  const apple = useSyncExternalStore(noopSubscribe, isApple, () => false);

  return (
    <a
      className="venue__button"
      href={apple ? APPLE_DIRECTIONS : GOOGLE_DIRECTIONS}
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg
        className="venue__button-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 11 21 3l-8 18-2-8-8-2Z" />
      </svg>
      Get directions
    </a>
  );
}

/** Top-down red car, nose pointing up, centred on (0, 0). */
function Car() {
  return (
    <g>
      <ellipse className="venue__car-shadow" cx="1.5" cy="3" rx="13" ry="22" />
      {/* headlight beams */}
      <path className="venue__car-beam" d="M-8 -20 L-15 -46 L-1 -46 Z" />
      <path className="venue__car-beam" d="M8 -20 L15 -46 L1 -46 Z" />
      {/* wheels */}
      <rect className="venue__car-wheel" x="-12.5" y="-14" width="4" height="9" rx="1.6" />
      <rect className="venue__car-wheel" x="8.5" y="-14" width="4" height="9" rx="1.6" />
      <rect className="venue__car-wheel" x="-12.5" y="8" width="4" height="9" rx="1.6" />
      <rect className="venue__car-wheel" x="8.5" y="8" width="4" height="9" rx="1.6" />
      {/* body */}
      <rect className="venue__car-body" x="-10" y="-22" width="20" height="44" rx="8" />
      <rect className="venue__car-shine" x="-10" y="-22" width="20" height="44" rx="8" />
      {/* bonnet and boot lines */}
      <path className="venue__car-line" d="M-7 -12 Q0 -15 7 -12 M-7 17 Q0 19.5 7 17" />
      {/* glass */}
      <path
        className="venue__car-glass"
        d="M-7.5 -9.5 Q0 -12.5 7.5 -9.5 L6.5 -3.5 L-6.5 -3.5 Z"
      />
      <path
        className="venue__car-glass"
        d="M-6.5 9 L6.5 9 L7.2 13.2 Q0 15.4 -7.2 13.2 Z"
      />
      {/* roof */}
      <rect className="venue__car-roof" x="-7" y="-3" width="14" height="12" rx="3" />
      {/* lights */}
      <circle className="venue__car-head" cx="-6.8" cy="-20" r="1.7" />
      <circle className="venue__car-head" cx="6.8" cy="-20" r="1.7" />
      <rect className="venue__car-tail" x="-9" y="20" width="4.4" height="1.8" rx="0.9" />
      <rect className="venue__car-tail" x="4.6" y="20" width="4.4" height="1.8" rx="0.9" />
    </g>
  );
}

/** Pin that drops in beside the end of the road once the car arrives. */
function Pin() {
  return (
    <g className="venue__pin" transform="translate(222 498)">
      <ellipse className="venue__pin-shadow" cx="0" cy="0" rx="9" ry="3" />
      <g className="venue__pin-body">
        <path
          className="venue__pin-shape"
          d="M0 0 C-14 -16 -17 -23 -17 -31 A17 17 0 0 1 17 -31 C17 -23 14 -16 0 0Z"
        />
        <circle className="venue__pin-dot" cx="0" cy="-31" r="6.5" />
      </g>
    </g>
  );
}

/**
 * Wedding reception venue page.
 *
 * A red car drives down a winding road as you scroll: the road scrolls
 * with the page and the car is held near the middle of the screen, sliding
 * along the road by the page's scroll position. When it reaches the end, a
 * pin drops in, and the venue details, map and directions fade in below.
 * Fading is done by the `js-reveal` classes handled by <Opening />.
 */
export default function Venue() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const carRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const path = pathRef.current;
    const car = carRef.current;
    if (!scene || !path || !car) return;

    // Sample the road once (position and heading at even distances) so a
    // scroll frame never has to query the SVG path.
    const total = path.getTotalLength();
    const STEPS = 400;
    const xs: number[] = [];
    const ys: number[] = [];
    const angles: number[] = [];
    for (let i = 0; i <= STEPS; i++) {
      const len = (total * i) / STEPS;
      const here = path.getPointAtLength(len);
      const ahead = path.getPointAtLength(Math.min(total, len + 2));
      const behind = path.getPointAtLength(Math.max(0, len - 2));
      xs.push(here.x);
      ys.push(here.y);
      // nose points along the direction of travel (the car is drawn nose-up)
      angles.push(
        (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI + 90,
      );
    }
    const lastY = ys[STEPS];

    /** Fractional sample index where the road reaches height `y`. */
    const indexAt = (y: number) => {
      if (y <= ys[0]) return 0;
      if (y >= lastY) return STEPS;
      let i = 1;
      while (i < STEPS && ys[i] < y) i++;
      return i - 1 + (y - ys[i - 1]) / Math.max(0.0001, ys[i] - ys[i - 1]);
    };

    let frame = 0;
    let placed = false;
    let arrived: boolean | null = null;

    const update = () => {
      frame = 0;
      const rect = scene.getBoundingClientRect();
      const vh = window.innerHeight;
      // nothing to move while the road is well off screen
      if (placed && (rect.bottom < -vh || rect.top > vh * 2)) return;

      const scale = rect.width / SCENE_W;
      const y = (vh * CAR_LINE - rect.top) / scale;

      const at = indexAt(y);
      const i = Math.min(STEPS - 1, Math.floor(at));
      const t = at - i;
      const x = xs[i] + (xs[i + 1] - xs[i]) * t;
      const py = ys[i] + (ys[i + 1] - ys[i]) * t;
      const turn = ((angles[i + 1] - angles[i] + 540) % 360) - 180;
      const angle = angles[i] + turn * t;

      // the car box is CAR_W x CAR_H scene units, centred on the road point
      const left = (x - CAR_W / 2) * scale;
      const top = (py - CAR_H / 2) * scale;
      car.style.transform = `translate3d(${left.toFixed(1)}px, ${top.toFixed(1)}px, 0) rotate(${angle.toFixed(1)}deg)`;
      placed = true;

      const isArrived = y >= lastY - 2;
      if (isArrived !== arrived) {
        arrived = isArrived;
        scene.toggleAttribute("data-arrived", isArrived);
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="venue" aria-labelledby="venue-title">
      <h2 id="venue-title" className="section-eyebrow js-reveal" style={delay(0)}>
        Wedding Reception Venue
      </h2>

      <div ref={sceneRef} className="venue__scene js-reveal" style={delay(0.1)}>
        <svg
          className="venue__svg"
          viewBox={`0 0 ${SCENE_W} ${SCENE_H}`}
          role="img"
          aria-label="A red car driving along a winding road to the venue"
        >
          <path className="venue__road-edge" d={ROAD} />
          <path className="venue__road" d={ROAD} />
          <path className="venue__road-line" d={ROAD} />
          {/* invisible copy used to measure the road */}
          <path ref={pathRef} d={ROAD} fill="none" stroke="none" />
          <Pin />
        </svg>
        {/* the car is its own layer so moving it never repaints the road */}
        <div ref={carRef} className="venue__car" aria-hidden="true">
          <svg
            className="venue__car-svg"
            viewBox={`${-CAR_W / 2} ${-CAR_H / 2} ${CAR_W} ${CAR_H}`}
          >
            <Car />
          </svg>
        </div>
      </div>

      <div className="venue__details">
        <p className="venue__name js-reveal" style={delay(0)}>
          {VENUE.name}
        </p>
        <p className="venue__address js-reveal" style={delay(0.1)}>
          {VENUE.address}
        </p>
      </div>

      <div className="venue__map js-reveal" style={delay(0)}>
        <iframe
          className="venue__map-frame"
          title={`Map showing ${VENUE.name}`}
          src={MAP_EMBED}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      <div className="js-reveal" style={delay(0.1)}>
        <DirectionsButton />
      </div>
    </section>
  );
}
