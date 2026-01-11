import type { Filters } from "@/lib/types";

export function buildScryfallQuery(f: Filters): string {
  const parts: string[] = [];

  const user = f.query.trim();
  if (user) parts.push(user);

  if (f.colors.length > 0) {
    // "includes at least these colors"
    parts.push(`c>=${f.colors.join("")}`);
  }

  if (f.type.trim()) {
    parts.push(`t:${escapeQueryToken(f.type.trim())}`);
  }

  if (f.rarity !== "any") {
    parts.push(`r:${f.rarity}`);
  }

  if (f.setCode.trim()) {
    parts.push(`set:${escapeQueryToken(f.setCode.trim())}`);
  }

  const mvMin = toIntOrNull(f.mvMin);
  const mvMax = toIntOrNull(f.mvMax);

  if (mvMin !== null) parts.push(`mv>=${mvMin}`);
  if (mvMax !== null) parts.push(`mv<=${mvMax}`);

  // If the user didn't type anything at all, default to paper cards.
  if (parts.length === 0) parts.push("game:paper");

  return parts.join(" ");
}

function toIntOrNull(v: string): number | null {
  const t = v.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return Math.max(0, Math.floor(n));
}

/**
 * Very small helper to keep spaces/special chars from breaking the query.
 * Scryfall syntax is robust, but our filter inputs are "token-like".
 */
function escapeQueryToken(token: string): string {
  if (/^[a-zA-Z0-9_-]+$/.test(token)) return token;
  return `"${token.replaceAll('"', '\"')}"`;
}
