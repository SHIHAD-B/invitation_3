import { ImageResponse } from "next/og";

// Browser tab icon: "AS" on the gold medallion colours used on the invitation.
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<Monogram font={14} />, { ...size });
}

/** Shared with apple-icon.tsx. `font` is the text size in px. */
export function Monogram({ font }: { font: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "50%",
        background:
          "linear-gradient(135deg, #f9e08f 0%, #dba93e 55%, #b07d24 100%)",
        color: "#5c4424",
        fontSize: font,
        fontWeight: 700,
        letterSpacing: "-0.02em",
      }}
    >
      AS
    </div>
  );
}
