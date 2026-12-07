import type { Metadata, Viewport } from "next";
import { Amiri, Cormorant_Garamond, Pinyon_Script } from "next/font/google";
import "./globals.css";

const body = Cormorant_Garamond({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const pinyon = Pinyon_Script({
  variable: "--font-pinyon",
  subsets: ["latin"],
  weight: "400",
});

const arabic = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Afreena K S & Shuhaib Babu | Wedding Invitation",
  description:
    "You are invited to share in the blessed beginning of Afreena K S & Shuhaib Babu.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6e9c9",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${pinyon.variable} ${arabic.variable} h-full antialiased`}
    >
      <body className="paper min-h-full flex flex-col">{children}</body>
    </html>
  );
}
