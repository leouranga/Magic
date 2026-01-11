import type { Metadata } from "next";
import { Inter, Cinzel } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MTG Search",
  description: "Search Magic: The Gathering cards.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${cinzel.variable}`}>
      <body className="grain min-h-dvh">
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url(/bg.png)" }}
          />
        </div>
        <Header />

        <div className="h-[88px] md:h-[96px]" />

        <main className="relative z-10 mx-auto max-w-6xl px-4 pb-20">
          {children}
        </main>

        <footer className="relative z-10 mx-auto max-w-6xl px-4 pb-10 pt-4 text-xs text-white/50">
          <div className="text-center">Leonardo Uranga. ©2026</div>
        </footer>
      </body>
    </html>
  );
}
