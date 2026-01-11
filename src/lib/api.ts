import type {
  ScryfallCard,
  ScryfallError,
  ScryfallList,
  ScryfallSet,
} from "@/lib/scryfall-types";

export async function fetchCards(args: {
  q: string;
  page: number;
  order: string;
  dir: string;
}): Promise<ScryfallList<ScryfallCard> | ScryfallError> {
  const url = new URL("/api/cards", window.location.origin);
  url.searchParams.set("q", args.q);
  url.searchParams.set("page", String(args.page));
  url.searchParams.set("order", args.order);
  url.searchParams.set("dir", args.dir);

  const res = await fetch(url.toString(), { cache: "no-store" });
  return res.json();
}

export async function fetchSets(): Promise<
  { object: "list"; data: ScryfallSet[] } | ScryfallError
> {
  const url = new URL("/api/sets", window.location.origin);
  const res = await fetch(url.toString(), { cache: "no-store" });
  return res.json();
}
