"use client";

import * as React from "react";
import { Button } from "@/components/ui/Button";

export function PaginationBar({
  page,
  totalCards,
  canPrev,
  canNext,
  onPrev,
  onNext,
}: {
  page: number;
  totalCards: number;
  canPrev: boolean;
  canNext: boolean;
  onPrev: () => void;
  onNext: () => void;
}) {
  const totalPages = Math.max(1, Math.ceil(totalCards / 25));

  return (
    <div className="glass flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3">
      <div className="text-xs text-white/60">
        Ready • {totalCards.toLocaleString()} cards • Showing{" "}
        <span className="text-white/80">
          {totalCards === 0 ? 0 : (page - 1) * 24 + 1}–
          {Math.min(page * 24, totalCards)}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" disabled={!canPrev} onClick={onPrev}>
          Prev
        </Button>
        <div className="rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-white/70">
          Page {page} / {totalPages}
        </div>
        <Button variant="ghost" disabled={!canNext} onClick={onNext}>
          Next
        </Button>
      </div>
    </div>
  );
}
