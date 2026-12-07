"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Frame from "@/components/Frame";
import { OPEN_EVENT } from "@/components/MusicPlayer";

const SPARKLES = [
  { top: "18%", left: "22%", delay: "0s" },
  { top: "30%", left: "80%", delay: "1.1s" },
  { top: "62%", left: "14%", delay: "2.2s" },
  { top: "74%", left: "86%", delay: "0.6s" },
  { top: "12%", left: "62%", delay: "1.8s" },
  { top: "86%", left: "40%", delay: "2.9s" },
];

function Divider({ position }: { position: "top" | "bottom" }) {
  return (
    <Image
      className="tap__divider"
      src={`/images/dividers/divider-${position}.png`}
      alt=""
      width={1000}
      height={165}
      unoptimized
      priority
    />
  );
}
export default function IntroSeal() {
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(false);

  // lock page scroll while the intro is showing
  useEffect(() => {
    if (open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // remove from the DOM after the fade-out has finished
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => setGone(true), 1000);
    return () => clearTimeout(t);
  }, [open]);

  if (gone) return null;

  return (
    <button
      type="button"
      className="intro paper"
      data-open={open}
      onClick={() => {
        // lets the hero play its entrance animation
        document.documentElement.dataset.opened = "true";
        // starts the music: must happen synchronously inside this tap
        window.dispatchEvent(new Event(OPEN_EVENT));
        setOpen(true);
      }}
      aria-label="Tap to open the invitation"
    >
      {SPARKLES.map((s) => (
        <span
          key={s.top + s.left}
          className="sparkle"
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
        />
      ))}

      <Frame />

      <div className="seal-wrap">
        <div className="seal-float">
          <div className="seal">
            <Image
              className="seal__img"
              src="/images/medallion.png"
              alt="A S monogram medallion"
              width={1125}
              height={1099}
              sizes="(max-width: 640px) 64vw, 248px"
              priority
            />
            <span className="seal__shine" />
          </div>
        </div>
      </div>

      <div className="tap">
        <Divider position="top" />
        <span className="tap__label">Tap to open</span>
        <Divider position="bottom" />
      </div>
    </button>
  );
}
