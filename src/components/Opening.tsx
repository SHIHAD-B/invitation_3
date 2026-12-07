"use client";

import { useEffect, useRef } from "react";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
/** map p from [a, b] to 0..1 */
const range = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeIn = (t: number) => t * t;

/** Scroll progress (0..1) at which the second page starts to be revealed. */
const REVEAL_AT = 0.74;

/**
 * Scroll-driven transition from the hero to the second page.
 *
 *  0.00 - 0.30  hero text fades away slowly
 *  0.00 - 0.85  backdrop zooms into the palace doorway
 *  0.35 - 0.78  the doorway's light washes the screen out
 *  0.74 - 1.00  hero lifts away, second page settles in
 *
 * The hero is pinned (sticky) while the user scrolls through a tall track.
 * Progress is written to CSS variables on the root; all visuals live in CSS.
 */
export default function Opening({
  stage,
  children,
}: {
  stage: React.ReactNode;
  children: React.ReactNode;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!root || !track || !stage) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      // measure the real pinned height (100dvh) so mobile toolbars can't
      // make the progress finish before the hero actually un-pins
      const distance = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const p = clamp(-root.getBoundingClientRect().top / distance);

      const text = easeInOut(range(p, 0, 0.3));
      const zoom = easeIn(range(p, 0, 0.85));
      const veil = easeInOut(range(p, 0.35, 0.78));
      // hero is fully gone exactly when the page reaches the top
      const lift = easeInOut(range(p, REVEAL_AT, 1));

      const s = root.style;
      s.setProperty("--p", p.toFixed(4));
      s.setProperty("--text-o", (1 - text).toFixed(3));
      s.setProperty("--text-y", `${(-28 * text).toFixed(1)}px`);
      s.setProperty("--zoom", (1 + zoom * 3.4).toFixed(3));
      s.setProperty("--veil", veil.toFixed(3));
      s.setProperty("--stage-o", (1 - lift).toFixed(3));
      s.setProperty("--page-zoom", (1 + (1 - lift) * 0.14).toFixed(4));

      // reveal second-page items once the hero has lifted away
      const revealed = p >= REVEAL_AT;
      root.toggleAttribute("data-revealed", revealed);
      root.toggleAttribute("data-done", p >= 0.995);
      if (revealed) {
        root
          .querySelectorAll<HTMLElement>(".js-reveal:not(.is-visible)")
          .forEach((el) => {
            if (el.getBoundingClientRect().top < vh * 0.92) {
              el.classList.add("is-visible");
            }
          });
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
    <div ref={rootRef} className="opening">
      <div ref={trackRef} className="opening__track">
        <div ref={stageRef} className="opening__stage">
          {stage}
          <div className="opening__veil" aria-hidden="true" />
        </div>
      </div>
      {children}
    </div>
  );
}
