"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const goToHomeTop = React.useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();

      if (pathname === "/") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      router.push("/");
    },
    [pathname, router]
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl border-b border-white/10" />

      <div className="relative mx-auto max-w-6xl px-3 py-2 sm:px-4 sm:py-4">
        <div className="flex justify-center">
          <div className="glass w-full max-w-6xl rounded-xl sm:rounded-2xl px-3 py-2 sm:px-5 sm:py-3 bg-black/35 backdrop-blur-xl border border-white/10">
            <div className="grid grid-cols-3 items-center">
              <div />

              <Link
                href="/"
                onClick={goToHomeTop}
                className="justify-self-center text-center"
                aria-label="Go to home and scroll to top"
              >
                <span className="font-[var(--font-cinzel)] text-sm sm:text-lg tracking-wide whitespace-nowrap">
                  Magic: The Gathering
                </span>
              </Link>

              <div className="justify-self-end" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
