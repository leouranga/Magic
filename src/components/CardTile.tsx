"use client";

import * as React from "react";
import Image from "next/image";
import type { ScryfallCard } from "@/lib/scryfall-types";
import { cardImage, cardPriceUSD } from "@/lib/utils";
import { IconExternalLink } from "@/components/ui/Icons";

export function CardTile({ card }: { card: ScryfallCard }) {
  const ref = React.useRef<HTMLAnchorElement | null>(null);

  const img = cardImage(card);
  const price = cardPriceUSD(card);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1

    const ry = (px - 0.5) * 14; // deg
    const rx = (0.5 - py) * 14; // deg

    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);
    el.style.setProperty("--sx", `${Math.round(px * 100)}%`);
    el.style.setProperty("--sy", `${Math.round(py * 100)}%`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", `0deg`);
    el.style.setProperty("--ry", `0deg`);
    el.style.setProperty("--sx", `50%`);
    el.style.setProperty("--sy", `0%`);
  };

  return (
    <a
      ref={ref}
      href={card.scryfall_uri}
      className="card-tilt group relative block"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      aria-label={`Open ${card.name} on Scryfall`}
    >
      <div className="card-shine glass overflow-hidden rounded-[18px] border border-white/[0.15]">
        <div className="relative aspect-[63/88] w-full">
          {img ? (
            <Image
              src={img}
              alt={card.name}
              fill
              sizes="(max-width: 768px) 90vw, (max-width: 1200px) 33vw, 25vw"
              className="object-cover"
              priority={false}
            />
          ) : (
            <div className="grid h-full w-full place-items-center bg-black/30 text-xs text-white/50">
              No image
            </div>
          )}
        </div>

        <div className="space-y-1 px-3 pb-3 pt-2">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">{card.name}</div>
              <div className="truncate text-xs text-white/60">{card.type_line}</div>
            </div>
            <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-black/25 text-white/70 opacity-0 transition group-hover:opacity-100">
              <IconExternalLink className="h-4 w-4" />
            </span>
          </div>

          <div className="flex items-center justify-between text-[11px] text-white/[0.55]">
            <span className="rounded-lg border border-white/10 bg-black/20 px-2 py-1">
              {price ?? "—"}
            </span>
            <span className="text-white/[0.35]">Scryfall</span>
          </div>
        </div>
      </div>
    </a>
  );
}

export function CardSkeleton() {
  return (
    <div className="glass overflow-hidden rounded-[18px] border border-white/[0.15]">
      <div className="aspect-[63/88] w-full animate-pulse bg-white/5" />
      <div className="space-y-2 px-3 pb-3 pt-2">
        <div className="h-4 w-3/4 animate-pulse rounded bg-white/10" />
        <div className="h-3 w-2/3 animate-pulse rounded bg-white/[0.08]" />
        <div className="h-6 w-20 animate-pulse rounded bg-white/[0.08]" />
      </div>
    </div>
  );
}
