import Image from "next/image";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/** Closing note at the very end of the invitation. */
export default function Closing() {
  return (
    <section className="closing" aria-label="Closing note">
      <Image
        className="closing__divider js-reveal"
        style={delay(0)}
        src="/images/dividers/divider-top.png"
        alt=""
        width={1000}
        height={165}
        unoptimized
      />

      <blockquote className="closing__quote js-reveal" style={delay(0.1)}>
        <p>
          Love grows more beautiful when it is shared with the people we hold
          dear. Your presence, your smiles and your duas are the most precious
          gifts we could ask for as we begin this new chapter together.
        </p>
      </blockquote>

      <p className="closing__thanks js-reveal" style={delay(0.2)}>
        Jazakallahu khairan
      </p>

      <p className="closing__names js-reveal" style={delay(0.3)}>
        Afreena <span>&amp;</span> Shuhaib
      </p>

      <Image
        className="closing__divider js-reveal"
        style={delay(0.4)}
        src="/images/dividers/divider-bottom.png"
        alt=""
        width={1000}
        height={165}
        unoptimized
      />

      <a
        className="closing__credit js-reveal"
        style={delay(0.5)}
        href="https://tadwin-website.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          className="closing__heart"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 21.2 10.6 20C5.4 15.3 2 12.2 2 8.4 2 5.3 4.4 3 7.4 3c1.7 0 3.4.8 4.6 2.1C13.2 3.8 14.9 3 16.6 3 19.6 3 22 5.3 22 8.4c0 3.8-3.4 6.9-8.6 11.6L12 21.2Z" />
        </svg>
        <span>Tadwin Solutions</span>
      </a>
    </section>
  );
}
