import Image from "next/image";

const CORNERS = ["tl", "tr", "bl", "br"] as const;

/** Small ornament that sits on the middle of the top/bottom frame line. */
function Fleuron({ position }: { position: "top" | "bottom" }) {
  return (
    <Image
      className={`frame__fleuron frame__fleuron--${position}`}
      src={`/images/fleurons/fleuron-${position}.png`}
      alt=""
      width={312}
      height={240}
      unoptimized
      priority
    />
  );
}

/** Gold frame: hairlines along the edges joined to the four corner ornaments. */
export default function Frame() {
  return (
    <div className="frame" aria-hidden="true">
      <span className="frame__line frame__line--top" />
      <span className="frame__line frame__line--bottom" />
      <span className="frame__line frame__line--left" />
      <span className="frame__line frame__line--right" />

      {CORNERS.map((c) => (
        <Image
          key={c}
          className={`frame__corner frame__corner--${c}`}
          src={`/images/corners/corner-${c}.png`}
          alt=""
          width={480}
          height={542}
          unoptimized
          priority
        />
      ))}

      <Fleuron position="top" />
      <Fleuron position="bottom" />
    </div>
  );
}
