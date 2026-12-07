"use client";

import { useEffect, useState } from "react";
import { eventDate } from "@/lib/event";

const pad = (n: number) => String(n).padStart(2, "0");

function split(ms: number) {
  const t = Math.max(0, Math.floor(ms / 1000));
  return [
    { label: "Days", value: Math.floor(t / 86400) },
    { label: "Hours", value: Math.floor((t % 86400) / 3600) },
    { label: "Min", value: Math.floor((t % 3600) / 60) },
    { label: "Sec", value: t % 60 },
  ];
}

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export default function Countdown() {
  // null until mounted, so server and client markup match
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setLeft(eventDate.getTime() - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = split(left ?? 0);

  return (
    <section className="countdown" aria-labelledby="countdown-title">
      <h2 id="countdown-title" className="section-eyebrow js-reveal" style={delay(0)}>
        Countdown
      </h2>

      <div className="countdown__grid js-reveal" style={delay(0.1)} role="timer">
        {units.map((u) => (
          <div key={u.label} className="countdown__cell">
            <span className="countdown__value">
              {left === null ? "--" : pad(u.value)}
            </span>
            <span className="countdown__label">{u.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
