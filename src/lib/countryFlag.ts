/** Regional-indicator emoji flag from ISO 3166-1 alpha-2 (e.g. IN → 🇮🇳). No external assets. */
export function flagEmoji(iso3166Alpha2: string): string {
  const code = iso3166Alpha2.toUpperCase();
  if (code.length !== 2 || !/^[A-Z]{2}$/.test(code)) return "🏳️";
  const points = [...code].map((char) => 0x1f1e6 - 65 + char.charCodeAt(0));
  return String.fromCodePoint(...points);
}

export function detectCountryLabelFromBrowser(): string | null {
  if (typeof navigator === "undefined") return null;
  try {
    const locale = navigator.language || "";
    const maximized = new Intl.Locale(locale).maximize();
    const region = maximized.region;
    if (region && /^[A-Z]{2}$/.test(region)) return region;
  } catch {
    /* ignore */
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz.includes("Kolkata") || tz.includes("Calcutta")) return "IN";
  } catch {
    /* ignore */
  }
  return null;
}