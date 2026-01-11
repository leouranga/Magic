import type { ScryfallCard } from "@/lib/scryfall-types";

export function cardImage(card: ScryfallCard): string | null {
  if (card.image_uris?.normal) return card.image_uris.normal;
  const face = card.card_faces?.find((f) => f.image_uris?.normal);
  return face?.image_uris?.normal ?? null;
}

export function cardPriceUSD(card: ScryfallCard): string | null {
  const p = card.prices?.usd ?? null;
  return p ? `$${p}` : null;
}
