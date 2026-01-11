import { NextResponse } from "next/server";

const SCRYFALL_SETS = "https://api.scryfall.com/sets";

export async function GET() {
  try {
    const res = await fetch(SCRYFALL_SETS, {
      next: { revalidate: 60 * 60 * 24 },
      headers: {
        "User-Agent": "MTG leo.uranga@hotmail.com",
        Accept: "application/json",
      },
    });

    const data = await res.json();

    return NextResponse.json(data, {
      status: res.status,
      headers: {
        "Cache-Control": "public, max-age=0, s-maxage=86400",
      },
    });
  } catch (err) {
    return NextResponse.json(
      { object: "error", details: "Failed to reach Scryfall." },
      { status: 502 }
    );
  }
}
