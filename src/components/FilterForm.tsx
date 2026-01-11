"use client";

import * as React from "react";
import type { Filters, Rarity, SortDir, SortOrder } from "@/lib/types";
import type { ScryfallSet } from "@/lib/scryfall-types";
import { ManaToggle } from "@/components/ManaToggle";

const rarityOptions: Array<{ value: Rarity; label: string }> = [
  { value: "any", label: "Any" },
  { value: "common", label: "Common" },
  { value: "uncommon", label: "Uncommon" },
  { value: "rare", label: "Rare" },
  { value: "mythic", label: "Mythic" },
];

const orderOptions: Array<{ value: SortOrder; label: string }> = [
  { value: "relevance", label: "Relevance" },
  { value: "name", label: "Name" },
  { value: "usd", label: "USD Price" },
  { value: "released", label: "Release date" },
];

const dirOptions: Array<{ value: SortDir; label: string }> = [
  { value: "auto", label: "Auto" },
  { value: "asc", label: "Asc" },
  { value: "desc", label: "Desc" },
];

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-1 text-[10px] font-medium tracking-widest text-white/60">
      {children}
    </div>
  );
}

export function FilterForm({
  filters,
  onChange,
  sets,
  dense = false,
}: {
  filters: Filters;
  onChange: (patch: Partial<Filters>) => void;
  sets: ScryfallSet[];
  dense?: boolean;
}) {
  const pad = dense ? "gap-3" : "gap-4";

  const toggleColor = (c: "w" | "u" | "b" | "r" | "g") => {
    const exists = filters.colors.includes(c);
    const next = exists
      ? filters.colors.filter((x) => x !== c)
      : [...filters.colors, c];
    onChange({ colors: next });
  };

  return (
    <div className={`grid ${pad}`}>
      <div className="grid gap-3 md:grid-cols-[1.4fr_1fr]">
        <div>
          <FieldLabel>NAME / TEXT</FieldLabel>
          <input
            value={filters.query}
            onChange={(e) => onChange({ query: e.target.value })}
            placeholder={`e.g. "Black Lotus" or o:"draw a card"`}
            className="field w-full rounded-xl px-3 py-2 text-sm"
          />
          <div className="mt-1 text-[11px] text-white/40">
            Raw Scryfall syntax allowed.
          </div>
        </div>

        <div>
          <FieldLabel>COLORS</FieldLabel>
          <div className="flex flex-wrap items-center gap-2">
            {(["w", "u", "b", "r", "g"] as const).map((m) => (
              <ManaToggle
                key={m}
                mana={m}
                active={filters.colors.includes(m)}
                onToggle={toggleColor}
              />
            ))}
          </div>
          <div className="mt-1 text-[11px] text-white/40">
            Uses Scryfall color syntax: c:w, c&gt;=b, etc.
          </div>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div>
          <FieldLabel>TYPE</FieldLabel>
          <input
            value={filters.type}
            onChange={(e) => onChange({ type: e.target.value })}
            placeholder="creature, instant, artifact..."
            className="field w-full rounded-xl px-3 py-2 text-sm"
          />
        </div>

        <div>
          <FieldLabel>RARITY</FieldLabel>
          <select
            value={filters.rarity}
            onChange={(e) => onChange({ rarity: e.target.value as Rarity })}
            className="field w-full rounded-xl px-3 py-2 text-sm"
          >
            {rarityOptions.map((o) => (
              <option key={o.value} value={o.value} className="bg-black">
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <FieldLabel>SET</FieldLabel>
          <select
            value={filters.setCode}
            onChange={(e) => onChange({ setCode: e.target.value })}
            className="field w-full rounded-xl px-3 py-2 text-sm"
          >
            <option value="" className="bg-black">
              Any
            </option>
            {sets.map((s) => (
              <option key={s.id} value={s.code} className="bg-black">
                {s.name} ({s.code})
              </option>
            ))}
          </select>
          <div className="mt-1 text-[11px] text-white/40">
            Full set list (alphabetical).
          </div>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-[1fr_1fr_1.2fr_1fr]">
        <div>
          <FieldLabel>MANA VALUE MIN</FieldLabel>
          <input
            value={filters.mvMin}
            onChange={(e) => onChange({ mvMin: e.target.value })}
            placeholder="0"
            inputMode="numeric"
            className="field w-full rounded-xl px-3 py-2 text-sm"
          />
        </div>

        <div>
          <FieldLabel>MANA VALUE MAX</FieldLabel>
          <input
            value={filters.mvMax}
            onChange={(e) => onChange({ mvMax: e.target.value })}
            placeholder="99"
            inputMode="numeric"
            className="field w-full rounded-xl px-3 py-2 text-sm"
          />
        </div>

        <div>
          <FieldLabel>SORT</FieldLabel>
          <select
            value={filters.order}
            onChange={(e) => onChange({ order: e.target.value as SortOrder })}
            className="field w-full rounded-xl px-3 py-2 text-sm"
          >
            {orderOptions.map((o) => (
              <option key={o.value} value={o.value} className="bg-black">
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <FieldLabel>DIRECTION</FieldLabel>
          <select
            value={filters.dir}
            onChange={(e) => onChange({ dir: e.target.value as SortDir })}
            className="field w-full rounded-xl px-3 py-2 text-sm"
          >
            {dirOptions.map((o) => (
              <option key={o.value} value={o.value} className="bg-black">
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
