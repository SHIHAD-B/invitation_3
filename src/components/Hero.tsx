import Feathers from "@/components/Feathers";

/**
 * First section of the invitation, revealed after "Tap to open".
 * Phones get a portrait backdrop, wider screens a landscape one.
 */
export default function Hero() {
  return (
    <section className="hero">
      <picture>
        <source
          media="(min-aspect-ratio: 1/1)"
          srcSet="/images/hero/hero-bg-landscape.jpg"
        />
        <img
          className="hero__bg"
          src="/images/hero/hero-bg-portrait.jpg"
          alt=""
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <div className="hero__glow" aria-hidden="true" />
      <Feathers />

      <div className="hero__content">
        <p className="hero__bismillah reveal" lang="ar" dir="rtl">
          <span className="hero__bismillah-text">
            بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
          </span>
        </p>

        <p className="hero__salaam reveal" style={{ "--d": "0.25s" } as React.CSSProperties}>
          Assalamu Alaikum Wa Rahmatullahi Wa Barakatuh
        </p>

        <h1 className="hero__names reveal" style={{ "--d": "0.5s" } as React.CSSProperties}>
          <span>Afreena K S</span>
          <span className="hero__amp" aria-hidden="true">
            &amp;
          </span>
          <span className="sr-only">and</span>
          <span>Shuhaib Babu</span>
        </h1>

        <p className="hero__invite reveal" style={{ "--d": "0.8s" } as React.CSSProperties}>
          With the grace of Allah <span className="font-arabic">ﷻ</span> and in
          accordance with the Sunnah of our beloved Prophet{" "}
          <span className="font-arabic">ﷺ</span>, we invite you to share in this
          blessed beginning.
        </p>
      </div>
    </section>
  );
}
