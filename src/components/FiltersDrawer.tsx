"use client";

import * as React from "react";
import type { Filters } from "@/lib/types";
import type { ScryfallSet } from "@/lib/scryfall-types";
import { Button } from "@/components/ui/Button";
import { IconX } from "@/components/ui/Icons";
import { FilterForm } from "@/components/FilterForm";

export function FiltersDrawer({
  open,
  onClose,
  filters,
  onChange,
  onReset,
  sets,
}: {
  open: boolean;
  onClose: () => void;
  filters: Filters;
  onChange: (patch: Partial<Filters>) => void;
  onReset: () => void;
  sets: ScryfallSet[];
}) {
  React.useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="absolute left-1/2 top-4 w-[min(92vw,520px)] -translate-x-1/2 rounded-3xl glass-strong">
        <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
          <div>
            <div className="text-sm font-semibold">Filters</div>
            <div className="text-[11px] text-white/50">Press Escape to close.</div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={onReset}>
              Reset
            </Button>
            <Button variant="ghost" onClick={onClose} aria-label="Close">
              <IconX className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="max-h-[75vh] overflow-auto px-4 py-4">
          <FilterForm filters={filters} onChange={onChange} sets={sets} dense />
        </div>

        <div className="border-t border-white/10 px-4 py-3">
          <Button className="w-full" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}
