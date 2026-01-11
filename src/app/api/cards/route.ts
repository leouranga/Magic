import { NextResponse } from "next/server";

const SCRYFALL_SEARCH = "https://api.scryfall.com/cards/search";

const PAGE_SIZE = 24;

export async function GET(req: Request) {
  const url = new URL(req.url);

  const q = (url.searchParams.get("q") ?? "").trim() || "game:paper";
  const page = Math.max(1, Number(url.searchParams.get("page") ?? "1") || 1);
  const order = (url.searchParams.get("order") ?? "relevance").trim();
  const dir = (url.searchParams.get("dir") ?? "auto").trim();

  const upstream = new URL(SCRYFALL_SEARCH);
  upstream.searchParams.set("q", q);
  upstream.searchParams.set("page", String(page));
  upstream.searchParams.set("unique", "cards");
  upstream.searchParams.set("order", order);
  upstream.searchParams.set("dir", dir);

  try {
    const res = await fetch(upstream.toString(), {
      cache: "no-store",
      headers: {
        "User-Agent": "MTG leo.uranga@hotmail.com",
        Accept: "application/json",
      },
    });

    const data = await res.json();

    if (!res.ok || data?.object === "error") {
      return NextResponse.json(data, {
        status: res.status,
        headers: { "Cache-Control": "no-store" },
      });
    }

    const sliced = Array.isArray(data.data)
      ? data.data.slice(0, PAGE_SIZE)
      : [];

    const patched = {
      ...data,
      data: sliced,
      has_more: Boolean(data.has_more),
    };

    return NextResponse.json(patched, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json(
      { object: "error", details: "Failed to reach Scryfall." },
      { status: 502 }
    );
  }
}
