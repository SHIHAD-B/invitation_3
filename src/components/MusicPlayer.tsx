"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const SRC = "/audio/kaafi-hai-na.mp3";
const TARGET_VOLUME = 0.8;
const FADE_MS = 1500;

/** Fired by <IntroSeal /> inside the "Tap to open" click. */
export const OPEN_EVENT = "invitation:open";

/**
 * Background music. It starts when the invitation is opened (that tap is the
 * user gesture browsers require for sound) and loops. A floating round
 * button shows the music state and toggles it.
 */
export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeRef = useRef(0);
  const [playing, setPlaying] = useState(false);

  const fadeIn = useCallback((audio: HTMLAudioElement) => {
    cancelAnimationFrame(fadeRef.current);
    const start = performance.now();
    audio.volume = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / FADE_MS);
      audio.volume = TARGET_VOLUME * t;
      if (t < 1) fadeRef.current = requestAnimationFrame(step);
    };
    fadeRef.current = requestAnimationFrame(step);
  }, []);

  const start = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    fadeIn(audio);
    // may be refused by the browser: the button then stays in its "off" state
    audio.play().catch(() => setPlaying(false));
  }, [fadeIn]);

  // start with the invitation opening
  useEffect(() => {
    window.addEventListener(OPEN_EVENT, start);
    return () => window.removeEventListener(OPEN_EVENT, start);
  }, [start]);

  // keep the button in sync, and stay quiet while the page is in the background
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let resume = false;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onVisibility = () => {
      if (document.hidden) {
        resume = !audio.paused;
        if (resume) audio.pause();
      } else if (resume) {
        resume = false;
        audio.play().catch(() => {});
      }
    };

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      document.removeEventListener("visibilitychange", onVisibility);
      cancelAnimationFrame(fadeRef.current);
    };
  }, []);

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      cancelAnimationFrame(fadeRef.current);
      audio.volume = TARGET_VOLUME;
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }

  return (
    <>
      <audio ref={audioRef} src={SRC} loop preload="none" />

      <button
        type="button"
        className="music"
        data-playing={playing}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Pause music" : "Play music"}
      >
        <span className="music__ring" aria-hidden="true" />
        <span className="music__bars" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
    </>
  );
}
