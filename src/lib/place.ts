const names = new Intl.DisplayNames(["en"], { type: "region" });
const SHORT: Record<string, string> = { HK: "Hong Kong", MO: "Macau", UK: "United Kingdom" };

/**
 * Spell out a bare country code: "LK" becomes "Sri Lanka". Codes after a city
 * ("Pune, MH", "Austin, TX") are usually states, so those are left alone.
 */
export function placeName(location: string): string {
  const t = location.trim();
  if (!/^[A-Z]{2}$/.test(t)) return t;
  if (SHORT[t]) return SHORT[t];
  try {
    const name = names.of(t);
    return name && name !== t ? name : t;
  } catch {
    return t;
  }
}
