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
 * Progress is written to CSS variables on the pinned stage (and the page
 * zoom on the second page itself); all visuals live in CSS. Variables are
 * kept off the root so a scroll frame doesn't restyle the whole invitation.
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
    const page = track.nextElementSibling as HTMLElement | null;

    // only touch a variable when its value changes
    const written = new Map<string, string>();
    const set = (el: HTMLElement, name: string, value: string) => {
      if (written.get(name) === value) return;
      written.set(name, value);
      el.style.setProperty(name, value);
    };

    // Items fade in as they enter the bottom 92% of the screen (or are
    // already above it), watched by the browser instead of per frame.
    let observer: IntersectionObserver | null = null;
    const startReveal = () => {
      if (observer) return;
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      root.querySelectorAll(".js-reveal:not(.is-visible)").forEach((el) => io.observe(el));
      observer = io;
    };

    let frame = 0;
    let done: boolean | null = null;

    const update = () => {
      frame = 0;
      // measure the real pinned height so mobile toolbars can't make the
      // progress finish before the hero actually un-pins
      const distance = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const p = clamp(-root.getBoundingClientRect().top / distance);

      const text = easeInOut(range(p, 0, 0.3));
      const zoom = easeIn(range(p, 0, 0.85));
      const veil = easeInOut(range(p, 0.35, 0.78));
      // hero is fully gone exactly when the page reaches the top
      const lift = easeInOut(range(p, REVEAL_AT, 1));

      set(stage, "--text-o", (1 - text).toFixed(3));
      set(stage, "--text-y", `${(-28 * text).toFixed(1)}px`);
      set(stage, "--zoom", (1 + zoom * 3.4).toFixed(3));
      set(stage, "--veil", veil.toFixed(3));
      set(stage, "--stage-o", (1 - lift).toFixed(3));
      if (page) set(page, "--page-zoom", (1 + (1 - lift) * 0.14).toFixed(4));

      const isDone = p >= 0.995;
      if (isDone !== done) {
        done = isDone;
        root.toggleAttribute("data-done", isDone);
      }
      // reveal second-page items once the hero has lifted away
      if (p >= REVEAL_AT) startReveal();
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
      observer?.disconnect();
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
