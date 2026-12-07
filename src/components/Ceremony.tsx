import Image from "next/image";
import Frame from "@/components/Frame";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

function Divider({ position = "top" }: { position?: "top" | "bottom" }) {
  return (
    <Image
      className="ceremony__divider"
      src={`/images/dividers/divider-${position}.png`}
      alt=""
      width={1000}
      height={165}
      unoptimized
    />
  );
}

function Family({
  parents,
  relation,
  step,
}: {
  parents: [string, string];
  relation: string;
  step: number;
}) {
  return (
    <div className="family js-reveal" style={delay(step)}>
      <p className="family__title">Mr. &amp; Mrs.</p>
      <p className="family__name">{parents[0]}</p>
      <p className="family__name">{parents[1]}</p>
      <p className="family__relation">{relation}</p>
    </div>
  );
}

/** Third page of the invitation: the families and the couple. */
export default function Ceremony() {
  return (
    <section className="ceremony paper">
      <Frame />

      <div className="ceremony__content">
        <Family
          parents={["Shoukaith Ali", "Farijan"]}
          relation="Granddaughter of Late Yusif Haji & Late Muhammed"
          step={0}
        />

        <div className="ceremony__sep js-reveal" style={delay(0.1)}>
          <Divider position="top" />
        </div>

        <Family
          parents={["Babu Muhammed", "Mumthaz Babu"]}
          relation="Grandson of Late Muhammed Abdul Khader & Late Ali V.P"
          step={0.1}
        />

        <p className="ceremony__announce js-reveal" style={delay(0)}>
          With hearts full of joy, we joyfully announce the wedding of our
          children
        </p>

        <div className="couple js-reveal" style={delay(0.1)}>
          <div className="couple__person">
            <h2 className="couple__name">Shuhaib Babu</h2>
            <p className="couple__role">Groom</p>
          </div>

          <span className="couple__amp" aria-hidden="true">
            &amp;
          </span>

          <div className="couple__person">
            <h2 className="couple__name">Afreena K S</h2>
            <p className="couple__role">Bride</p>
          </div>
        </div>

        <div className="ceremony__end js-reveal" style={delay(0.2)}>
          <Divider position="bottom" />
        </div>
      </div>
    </section>
  );
}
