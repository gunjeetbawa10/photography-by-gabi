import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Photography by Gabi | Cardiff Studio, Family & Wedding Photographer",
  description:
    "Rated 5.0 stars across 31 Google reviews in Radyr, Cardiff. Natural, sunlit studio portraits, newborn sessions, and intimate Welsh wedding photography.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#C88A78] selection:text-[#FAF6F0]">
        {children}
      </body>
    </html>
  );
}
