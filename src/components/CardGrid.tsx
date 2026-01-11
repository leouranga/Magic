"use client";

import * as React from "react";
import type { ScryfallCard } from "@/lib/scryfall-types";
import { CardSkeleton, CardTile } from "@/components/CardTile";

export function CardGrid({
  cards,
  loading,
}: {
  cards: ScryfallCard[];
  loading: boolean;
}) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {loading
        ? Array.from({ length: 9 }).map((_, i) => <CardSkeleton key={i} />)
        : cards.map((c) => <CardTile key={c.id} card={c} />)}
    </div>
  );
}
