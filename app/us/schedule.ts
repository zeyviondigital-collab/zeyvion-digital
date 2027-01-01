/** Consultation times visitors can ask for. Each request is confirmed by email. */
export const US_ZONES = [
  ["America/New_York", "Eastern"],
  ["America/Chicago", "Central"],
  ["America/Denver", "Mountain"],
  ["America/Phoenix", "Arizona"],
  ["America/Los_Angeles", "Pacific"],
  ["America/Anchorage", "Alaska"],
  ["Pacific/Honolulu", "Hawaii"],
] as const;

export const WINDOWS = ["9 to 11 AM", "11 AM to 1 PM", "1 to 3 PM", "3 to 5 PM"];

const clock = (zone: string, now: Date) => new Intl.DateTimeFormat("en-US", { timeZone: zone, dateStyle: "short", timeStyle: "short" }).format(now);

/** The visitor's US zone, or Central when they are elsewhere. */
export function guessZone(now = new Date()) {
  const own = Intl.DateTimeFormat().resolvedOptions().timeZone;
  if (US_ZONES.some(([zone]) => zone === own)) return own;
  // Cities such as Detroit or Boise share a clock with one of the zones above.
  const inUs = /^America\/(Detroit|Boise|Juneau|Sitka|Nome|Metlakatla|Yakutat|Menominee|Indiana\/|Kentucky\/|North_Dakota\/)/.test(own);
  return (inUs && US_ZONES.find(([zone]) => clock(zone, now) === clock(own, now))?.[0]) || "America/Chicago";
}

/** The next weekdays in that zone, starting tomorrow. */
export function nextWeekdays(zone: string, count = 8, now = new Date()) {
  const [year, month, day] = new Intl.DateTimeFormat("en-CA", { timeZone: zone }).format(now).split("-").map(Number);
  const days: string[] = [];
  for (let i = 1; days.length < count; i++) {
    const date = new Date(Date.UTC(year, month - 1, day + i));
    if (date.getUTCDay() % 6) days.push(date.toLocaleDateString("en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric" }));
  }
  return days;
}
