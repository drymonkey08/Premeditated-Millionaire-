import type { Metadata } from "next";
import { Bebas_Neue, Barlow } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const barlow = Barlow({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Premeditated Millionaire — Wealth Isn't Luck. It's Premeditated.",
  description:
    "Bridge the gap between where you are and where you're meant to be. Mind. Money. Moves. Join thousands building wealth on purpose.",
  openGraph: {
    title: "Premeditated Millionaire",
    description: "Wealth isn't luck. It's premeditated.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${barlow.variable}`}
    >
      <body className="min-h-screen bg-[#0a0a0a] text-white font-[family-name:var(--font-barlow)]">
        {children}
      </body>
    </html>
  );
}
