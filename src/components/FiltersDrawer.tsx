"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import type { Filters } from "@/lib/types";
import type { ScryfallSet } from "@/lib/scryfall-types";
import { FilterForm } from "@/components/FilterForm";
import { Button } from "@/components/ui/Button";

type Props = {
  open: boolean;
  onClose: () => void;
  onReset: () => void;
  filters: Filters;
  onChange: (patch: Partial<Filters>) => void;
  sets: ScryfallSet[];
};

const MOBILE_HEADER_H = 64;

export function FiltersDrawer({
  open,
  onClose,
  onReset,
  filters,
  onChange,
  sets,
}: Props) {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);

  React.useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  React.useEffect(() => {
    if (!open) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open || !mounted) return null;

  const node = (
    <div className="fixed inset-0 z-[999] md:hidden">
      <button
        aria-label="Close filters"
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      <div
        className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-3 pb-3"
        style={{ top: MOBILE_HEADER_H }}
      >
        <div className="glass h-full overflow-hidden rounded-2xl border border-white/10 bg-black/35 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
            <div>
              <div className="text-sm font-semibold">Filters</div>
              <div className="text-[11px] text-white/50">
                Press Escape to close.
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={onReset}>
                Reset
              </Button>
              <Button variant="ghost" onClick={onClose}>
                Close
              </Button>
            </div>
          </div>

          <div className="h-[calc(100%-116px)] overflow-y-auto px-4 py-4">
            <FilterForm filters={filters} onChange={onChange} sets={sets} />
          </div>

          <div className="border-t border-white/10 px-4 py-3">
            <Button className="w-full" onClick={onClose}>
              Done
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(node, document.body);
}
