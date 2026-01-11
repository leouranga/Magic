export type ScryfallList<T> = {
  object: "list";
  total_cards: number;
  has_more: boolean;
  next_page?: string | null;
  data: T[];
};

export type ScryfallError = {
  object: "error";
  code?: string;
  status?: number;
  details: string;
  type?: string;
};

export type ScryfallSet = {
  object: "set";
  id: string;
  code: string;
  name: string;
  released_at: string | null;
  set_type: string;
};

export type ScryfallCardFace = {
  name: string;
  mana_cost?: string;
  type_line?: string;
  oracle_text?: string;
  image_uris?: {
    small?: string;
    normal?: string;
    large?: string;
    png?: string;
    art_crop?: string;
    border_crop?: string;
  };
};

export type ScryfallCard = {
  object: "card";
  id: string;
  name: string;
  type_line: string;
  oracle_text?: string;
  scryfall_uri: string;
  prices?: {
    usd?: string | null;
    usd_foil?: string | null;
    eur?: string | null;
    tix?: string | null;
  };
  image_uris?: {
    small?: string;
    normal?: string;
    large?: string;
    png?: string;
    art_crop?: string;
    border_crop?: string;
  };
  card_faces?: ScryfallCardFace[];
};
