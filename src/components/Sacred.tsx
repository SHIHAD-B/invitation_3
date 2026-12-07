import Image from "next/image";
import Frame from "@/components/Frame";

// top/left (%), size (px), delay (s)
const SPARKLES = [
  { top: 14, left: 20, size: 4, delay: 0 },
  { top: 22, left: 78, size: 3, delay: 0.9 },
  { top: 8, left: 52, size: 5, delay: 1.7 },
  { top: 44, left: 8, size: 3, delay: 2.4 },
  { top: 40, left: 92, size: 4, delay: 0.4 },
  { top: 66, left: 18, size: 3, delay: 1.3 },
  { top: 70, left: 84, size: 5, delay: 2.1 },
  { top: 30, left: 34, size: 3, delay: 2.9 },
  { top: 28, left: 66, size: 4, delay: 3.3 },
];

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/** Second page of the invitation: the opened Quran and the verse. */
export default function Sacred() {
  return (
    <section className="sacred paper">
      <Image
        className="sacred__floral sacred__floral--tl"
        src="/images/sacred/floral-corner.jpg"
        alt=""
        width={1024}
        height={1024}
        sizes="(max-width: 640px) 56vw, 22rem"
      />
      <Image
        className="sacred__floral sacred__floral--br"
        src="/images/sacred/floral-corner.jpg"
        alt=""
        width={1024}
        height={1024}
        sizes="(max-width: 640px) 56vw, 22rem"
      />
      <Frame />

      <div className="sacred__content">
        <p className="sacred__eyebrow js-reveal" style={delay(0)}>
          You are invited
        </p>

        <h2 className="sacred__title js-reveal" style={delay(0.12)}>
          A sacred union held in prayer and barakah.
        </h2>

        {/* No transform/opacity on this wrapper (it would isolate the
            multiply blend); its children fade in individually instead. */}
        <div className="quran js-reveal js-reveal--bare" style={delay(0.3)}>
          <span className="quran__shadow" aria-hidden="true" />
          <Image
            className="quran__img"
            src="/images/sacred/quran-open.jpg"
            alt="An opened Quran resting on a wooden stand"
            width={1024}
            height={1024}
            sizes="(max-width: 640px) 68vw, 18rem"
          />
          <span className="quran__shine" aria-hidden="true" />
          {SPARKLES.map((s) => (
            <span
              key={`${s.top}-${s.left}`}
              className="sparkle quran__sparkle"
              aria-hidden="true"
              style={
                {
                  top: `${s.top}%`,
                  left: `${s.left}%`,
                  "--s": `${s.size}px`,
                  animationDelay: `${s.delay}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <figure className="verse js-reveal" style={delay(0)}>
          <blockquote className="verse__text">
            &ldquo;And of His signs is that He created for you mates from among
            yourselves, that you may find tranquillity in them, and He placed
            between you affection and mercy.&rdquo;
          </blockquote>
          <figcaption className="verse__cite">Surah Ar-Rum 30:21</figcaption>
        </figure>

        <p className="sacred__note js-reveal" style={delay(0.1)}>
          We honour you with an invitation to witness this sacred union. Your
          presence will make this blessed day warmer, brighter, and more
          complete.
        </p>
      </div>
    </section>
  );
}
