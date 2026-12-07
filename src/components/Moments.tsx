import Image from "next/image";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/**
 * The couple's two portraits, set like framed prints that overlap a little.
 * The photos are large PNGs, so they go through next/image (resized, WebP).
 */
export default function Moments() {
  return (
    <section className="moments" aria-labelledby="moments-title">
      <h2 id="moments-title" className="section-eyebrow js-reveal" style={delay(0)}>
        Together
      </h2>

      <div className="moments__stage">
        <div className="moments__drift moments__drift--a">
          <figure className="moments__photo moments__photo--a js-reveal" style={delay(0.05)}>
            <Image
              src="/images/photo1.png"
              alt="Shuhaib and Afreena walking hand in hand, smiling at each other"
              width={682}
              height={1024}
              sizes="(min-width: 768px) 20rem, 62vw"
              quality={70}
            />
          </figure>
        </div>

        <div className="moments__drift moments__drift--b">
          <figure className="moments__photo moments__photo--b js-reveal" style={delay(0.2)}>
            <Image
              src="/images/photo2.png"
              alt="Shuhaib and Afreena standing side by side, smiling"
              width={512}
              height={1024}
              sizes="(min-width: 768px) 16rem, 50vw"
              quality={70}
            />
          </figure>
        </div>
      </div>

      <p className="moments__names js-reveal" style={delay(0)}>
        Afreena <span>&amp;</span> Shuhaib
      </p>
    </section>
  );
}
