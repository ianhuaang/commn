/** Parse neighborhoods from DB — supports legacy single `neighborhood` or JSON array */
export function parseNeighborhoods(
  neighborhoodsJson: string | null | undefined,
  legacySingle: string | null | undefined
): string[] {
  if (neighborhoodsJson) {
    try {
      const parsed = JSON.parse(neighborhoodsJson) as unknown;
      if (Array.isArray(parsed)) {
        return parsed.filter((n): n is string => typeof n === "string" && n.length > 0);
      }
    } catch {
      /* fall through */
    }
  }
  if (legacySingle) return [legacySingle];
  return [];
}

export function serializeNeighborhoods(list: string[]): string {
  return JSON.stringify([...new Set(list)]);
}
