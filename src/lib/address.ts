/**
 * Address is considered "exact" only when it includes area/street + city,
 * so distance calculations are meaningful (not just city center).
 * Example: "Koramangala, Bangalore" ✓  "Bangalore" ✗
 */
export function isExactAddress(address: string | null | undefined): boolean {
  if (!address || typeof address !== "string") return false;
  const t = address.trim();
  if (t.length < 5) return false;
  const hasComma = t.includes(",");
  const parts = t.split(/[,\s]+/).filter(Boolean);
  return hasComma && parts.length >= 2;
}
