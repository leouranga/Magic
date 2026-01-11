// src/app/cards/page.tsx
"use client";

import * as React from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { IconSearch, IconSliders } from "@/components/ui/Icons";
import { FilterForm } from "@/components/FilterForm";
import { FiltersDrawer } from "@/components/FiltersDrawer";
import { CardGrid } from "@/components/CardGrid";
import { PaginationBar } from "@/components/PaginationBar";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import type { Filters } from "@/lib/types";
import type {
  ScryfallCard,
  ScryfallError,
  ScryfallList,
  ScryfallSet,
} from "@/lib/scryfall-types";
import { buildScryfallQuery } from "@/lib/query";
import { fetchCards, fetchSets } from "@/lib/api";

const DEFAULT_FILTERS: Filters = {
  query: "",
  colors: [],
  type: "",
  rarity: "any",
  setCode: "",
  mvMin: "",
  mvMax: "",
  order: "relevance",
  dir: "auto",
};

function parseFilters(params: URLSearchParams): {
  filters: Filters;
  page: number;
} {
  const f: Filters = { ...DEFAULT_FILTERS };

  f.query = params.get("q") ?? "";
  f.type = params.get("type") ?? "";
  f.rarity = (params.get("rarity") as Filters["rarity"]) ?? "any";
  f.setCode = params.get("set") ?? "";
  f.mvMin = params.get("mvMin") ?? "";
  f.mvMax = params.get("mvMax") ?? "";
  f.order = (params.get("order") as Filters["order"]) ?? "relevance";
  f.dir = (params.get("dir") as Filters["dir"]) ?? "auto";

  const colors = (params.get("colors") ?? "").toLowerCase().trim();
  f.colors = colors
    ? (Array.from(new Set(colors.split(""))).filter((c) =>
        ["w", "u", "b", "r", "g"].includes(c)
      ) as Filters["colors"])
    : [];

  const p = Math.max(1, Number(params.get("page") ?? "1") || 1);
  return { filters: f, page: p };
}

function toParams(filters: Filters, page: number): string {
  const p = new URLSearchParams();

  const q = filters.query.trim();
  if (q) p.set("q", q);

  if (filters.colors.length) p.set("colors", filters.colors.join(""));

  const type = filters.type.trim();
  if (type) p.set("type", type);

  if (filters.rarity !== "any") p.set("rarity", filters.rarity);

  const setCode = filters.setCode.trim();
  if (setCode) p.set("set", setCode);

  const mvMin = filters.mvMin.trim();
  const mvMax = filters.mvMax.trim();
  if (mvMin) p.set("mvMin", mvMin);
  if (mvMax) p.set("mvMax", mvMax);

  if (filters.order !== "relevance") p.set("order", filters.order);
  if (filters.dir !== "auto") p.set("dir", filters.dir);

  if (page !== 1) p.set("page", String(page));

  const s = p.toString();
  return s ? `?${s}` : "";
}

export default function CardsPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initial = React.useMemo(
    () => parseFilters(new URLSearchParams(searchParams.toString())),
    [searchParams]
  );

  const [filters, setFilters] = React.useState<Filters>(initial.filters);
  const [page, setPage] = React.useState<number>(initial.page);

  React.useEffect(() => {
    router.replace(`${pathname}${toParams(filters, page)}`, { scroll: false });
  }, [filters, page, router, pathname]);

  const [drawerOpen, setDrawerOpen] = React.useState(false);

  // Sets list
  const [sets, setSets] = React.useState<ScryfallSet[]>([]);
  React.useEffect(() => {
    let alive = true;
    fetchSets()
      .then((res) => {
        if (!alive) return;
        if ((res as ScryfallError).object === "error") return;

        // Alphabetical
        const list = (res as { object: "list"; data: ScryfallSet[] }).data
          .slice()
          .filter((s) => Boolean(s.code) && Boolean(s.name))
          .sort((a, b) => a.name.localeCompare(b.name));

        setSets(list);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const debouncedQuery = useDebouncedValue(filters.query, 320);

  // Reset to page 1 whenever filters
  React.useEffect(() => {
    setPage(1);
  }, [
    debouncedQuery,
    filters.colors.join(""),
    filters.type,
    filters.rarity,
    filters.setCode,
    filters.mvMin,
    filters.mvMax,
    filters.order,
    filters.dir,
  ]);

  const effectiveFilters = React.useMemo(
    () => ({ ...filters, query: debouncedQuery }),
    [filters, debouncedQuery]
  );

  const [data, setData] = React.useState<ScryfallList<ScryfallCard> | null>(
    null
  );
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState<boolean>(false);

  React.useEffect(() => {
    let alive = true;
    const q = buildScryfallQuery(effectiveFilters);

    setLoading(true);
    setError(null);

    fetchCards({
      q,
      page,
      order: effectiveFilters.order,
      dir: effectiveFilters.dir,
    })
      .then((res) => {
        if (!alive) return;

        if ((res as ScryfallError).object === "error") {
          setError((res as ScryfallError).details || "Search failed.");
          setData({
            object: "list",
            total_cards: 0,
            has_more: false,
            data: [],
          });
        } else {
          setData(res as ScryfallList<ScryfallCard>);
        }
      })
      .catch(() => {
        if (!alive) return;
        setError("Request failed.");
      })
      .finally(() => {
        if (!alive) return;
        setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [effectiveFilters, page]);

  const onChange = (patch: Partial<Filters>) =>
    setFilters((p) => ({ ...p, ...patch }));

  const onReset = () => {
    setFilters(DEFAULT_FILTERS);
    setPage(1);
  };

  const cards = data?.data ?? [];
  const totalCards = data?.total_cards ?? 0;
  const canPrev = page > 1;
  const canNext = Boolean(data?.has_more);

  return (
    <div className="space-y-5">
      <section className="relative overflow-hidden rounded-[28px] border border-white/10 bg-black/20 px-4 py-10 md:px-8">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-28 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(255,120,40,0.35),transparent_65%)] blur-2xl" />
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(140,90,255,0.28),transparent_65%)] blur-2xl" />
          <div className="absolute bottom-0 left-1/2 h-64 w-[900px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,180,110,0.14),transparent_70%)] blur-2xl" />
        </div>

        <div className="relative">
          <div className="font-[var(--font-cinzel)] text-[42px] leading-[1] tracking-[0.08em] text-white/90 md:text-[72px]">
            MAGIC
          </div>
          <div className="mt-2 text-sm text-white/[0.65] md:text-base">
            Hunt cards with a dark, glassy UI — powered by Scryfall.
          </div>
          <div className="mt-4 text-xs text-white/[0.45]">
            Tip: paste advanced syntax like{" "}
            <span className="text-white/70">t:dragon r:mythic</span>.
          </div>
        </div>
      </section>

      <div className="relative">
        <div className="glass rounded-3xl px-4 py-4 md:px-6 md:py-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold">Search</div>
              <div className="text-xs text-white/[0.55]">
                25 cards per page. Filters map to Scryfall syntax.
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                className="md:hidden"
                onClick={() => setDrawerOpen(true)}
              >
                <IconSliders className="h-4 w-4" />
                Filters
              </Button>
              <Button variant="ghost" onClick={onReset}>
                Reset
              </Button>
            </div>
          </div>

          {/* Desktop filters */}
          <div className="mt-4 hidden md:block">
            <FilterForm filters={filters} onChange={onChange} sets={sets} />
          </div>

          {/* Mobile quick search */}
          <div className="mt-4 md:hidden">
            <div className="relative">
              <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/[0.45]" />
              <input
                value={filters.query}
                onChange={(e) => onChange({ query: e.target.value })}
                placeholder={`e.g. "Black Lotus" or o:"draw a card"`}
                className="field w-full rounded-xl py-3 pl-9 pr-3 text-sm"
              />
            </div>
            <div className="mt-2 text-[11px] text-white/[0.45]">
              Use Filters for colors, set, mana value, and sorting.
            </div>
          </div>
        </div>
      </div>

      <FiltersDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        onChange={onChange}
        onReset={onReset}
        sets={sets}
      />

      <div className="space-y-4">
        <PaginationBar
          page={page}
          totalCards={totalCards}
          canPrev={canPrev}
          canNext={canNext}
          onPrev={() => setPage((p) => Math.max(1, p - 1))}
          onNext={() => setPage((p) => p + 1)}
        />

        {error ? (
          <div className="glass rounded-2xl px-4 py-4 text-sm text-white/80">
            <div className="font-semibold text-white/90">Error</div>
            <div className="mt-1 text-white/70">{error}</div>
          </div>
        ) : null}

        {!loading && cards.length === 0 && !error ? (
          <div className="glass rounded-2xl px-4 py-6 text-sm text-white/70">
            No results. Try a different query or remove filters.
          </div>
        ) : null}

        <CardGrid cards={cards} loading={loading} />
      </div>
    </div>
  );
}
