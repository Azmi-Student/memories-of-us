import type { Metadata } from "next";
import { Caveat, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Memories of Us",
  description:
    "Scrapbook digital kenangan hubungan bergaya Warm Polaroid Collage.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${playfairDisplay.variable} ${caveat.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-cream font-sans text-ink antialiased selection:bg-blush selection:text-ink">
        {children}
      </body>
    </html>
  );
}
