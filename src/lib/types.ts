export type SortOrder = "relevance" | "name" | "usd" | "released";
export type SortDir = "auto" | "asc" | "desc";
export type Rarity = "any" | "common" | "uncommon" | "rare" | "mythic";

export type Filters = {
  query: string;
  colors: Array<"w" | "u" | "b" | "r" | "g">;
  type: string;
  rarity: Rarity;
  setCode: string;
  mvMin: string;
  mvMax: string;
  order: SortOrder;
  dir: SortDir;
};
