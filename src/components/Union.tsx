"use client";

import { useEffect, useRef } from "react";
import Frame from "@/components/Frame";
import Rings from "@/components/Rings";

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
/** map p from [a, b] to 0..1 */
const range = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Scroll transition from the ceremony page to the reception page.
 *
 *  - The ceremony text dissolves while this page slides up behind it.
 *  - Then a pinned screen plays (progress p, 0..1):
 *      0.04 - 0.42  two gold rings slide in from the sides
 *      0.40 - 0.56  they meet: a flash of light and sparks
 *      0.55 - 0.78  the joined rings rise up into an emblem
 *      0.64 - 1.00  the reception date fades in, line by line
 *  - Finally the pin releases and `children` (countdown, calendar, RSVP)
 *    scroll up as normal.
 *
 * Progress is written to CSS variables on the pinned stage (not the root,
 * which holds every later section); visuals live in CSS.
 */
export default function Union({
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
    const pinned = stageRef.current;
    if (!root || !track || !pinned) return;

    const items = Array.from(pinned.querySelectorAll<HTMLElement>("[data-stage]"));
    // the page right above: its text dissolves as this one arrives
    const previous = root.previousElementSibling as HTMLElement | null;
    const fading = previous?.querySelector<HTMLElement>(".ceremony__content") ?? null;

    // only touch a style when its value changes
    const written = new Map<string, string>();
    const changed = (key: string, value: string) => {
      if (written.get(key) === value) return false;
      written.set(key, value);
      return true;
    };
    const set = (name: string, value: string) => {
      if (changed(name, value)) pinned.style.setProperty(name, value);
    };

    let frame = 0;

    const update = () => {
      frame = 0;
      // read all layout first, then write
      const vh = window.innerHeight;
      const distance = Math.max(1, track.offsetHeight - pinned.offsetHeight);
      const p = clamp(-track.getBoundingClientRect().top / distance);
      const previousBottom = previous ? previous.getBoundingClientRect().bottom : 0;

      const travel = easeOut(range(p, 0.04, 0.42));
      const meet = range(p, 0.4, 0.56);
      const rise = easeInOut(range(p, 0.55, 0.78));

      set("--in", (1 - travel).toFixed(4));
      set("--flash", Math.sin(Math.PI * meet).toFixed(3));
      set("--rise", rise.toFixed(4));

      items.forEach((el, n) => {
        const i = Number(el.dataset.stage ?? 0);
        const t = easeOut(range(p, 0.64 + i * 0.06, 0.82 + i * 0.06));
        const o = t.toFixed(3);
        if (changed(`item${n}`, o)) {
          el.style.opacity = o;
          el.style.translate = `0 ${((1 - t) * 18).toFixed(1)}px`;
        }
      });

      if (fading) {
        const o = clamp((previousBottom - vh * 0.15) / (vh * 0.65)).toFixed(3);
        if (changed("fading", o)) fading.style.opacity = o;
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
    <div ref={rootRef} className="union paper">
      <Frame />

      <div ref={trackRef} className="union__track">
        <div ref={stageRef} className="union__stage">
          <Rings />
          {stage}
        </div>
      </div>

      <div className="union__rest">{children}</div>
    </div>
  );
}
