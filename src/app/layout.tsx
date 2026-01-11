import type { Metadata } from "next";
import { Inter, Cinzel } from "next/font/google";
import "./globals.css";
import Link from "next/link";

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
        <header className="relative z-10">
          <div className="mx-auto max-w-6xl px-4 py-4">
            <div className="glass flex items-center justify-between rounded-2xl px-4 py-3">
              <Link href="/cards" className="flex items-baseline gap-2">
                <span className="font-[var(--font-cinzel)] text-lg tracking-wide">
                  Magic: The Gathering
                </span>
                <span className="text-xs text-white/60">MTG Search</span>
              </Link>

              <nav className="flex items-center gap-2 text-sm text-white/80">
                <Link
                  href="/cards"
                  className="rounded-xl px-3 py-2 hover:bg-white/10"
                >
                  Cards
                </Link>
                <a
                  href="https://scryfall.com"
                  className="rounded-xl px-3 py-2 hover:bg-white/10"
                  target="_blank"
                  rel="noreferrer"
                >
                  Scryfall
                </a>
              </nav>
            </div>
          </div>
        </header>

        <main className="relative z-10 mx-auto max-w-6xl px-4 pb-20">
          {children}
        </main>

        <footer className="relative z-10 mx-auto max-w-6xl px-4 pb-10 pt-4 text-xs text-white/50">
          Data powered by Scryfall. This project is an unofficial fan UI.
        </footer>
      </body>
    </html>
  );
}
