import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {

  title:
    "24Kwinner India Best Online Gambling Site - 24KBET India's Most Popular Sportsbook",

  description:
    "24Kwinner is one of India’s leading online casino and sports betting platforms. Play over 5000 casino games including Blackjack, Roulette, Poker, Teen Patti, Aviator, Cricket betting, Slots and more. Claim a 100% welcome bonus and enjoy premium live gaming experience with 24KBET.",

  keywords: [
    "24kwinner",
    "24kbet",
    "24kwinner india",
    "24kbet india",
    "online casino india",
    "sports betting india",
    "online cricket betting",
    "live betting",
    "casino games",
    "teen patti",
    "aviator game",
    "blackjack",
    "roulette",
    "poker",
    "slot games",
    "live casino",
    "mobile casino sites",
    "casino bonuses india",
    "best betting sites in india",
    "online gambling site",
    "evo live",
    "jdb aviator",
    "real cash games",
    "sportsbook india",
    "24kwinner login",
  ],
 
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
      
    </html>
  );
}
