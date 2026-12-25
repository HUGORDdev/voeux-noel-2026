import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "boxicons/css/boxicons.min.css";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://noel.hugord.tech"),
  title: "Joyeux Noël à tous",
  description:
    "Une petite surprise vous attend. Touchez ce lien pour ouvrir la carte et découvrir vos vœux de Noël.",
};


export const viewport: Viewport = {
  themeColor: "#071124",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="font-sans bg-midnight text-ivory antialiased selection:bg-gold/30 selection:text-ivory">
        {children}
        <Analytics/>
      </body>
    </html>
  );
}
