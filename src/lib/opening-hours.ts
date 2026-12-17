import { OPENING_HOURS, RESTAURANT } from "@/data/restaurant";

/** "09:00" → "9am", "12:30" → "12:30pm". */
export function formatTime(time: string) {
  const [hours = 0, minutes = 0] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "pm" : "am";
  const hour = hours % 12 || 12;
  return minutes
    ? `${hour}:${String(minutes).padStart(2, "0")}${suffix}`
    : `${hour}${suffix}`;
}

export interface OpenStatus {
  open: boolean;
  label: string;
}

/** Whether the restaurant is open at `now`, in its own timezone. */
export function getOpenStatus(now: Date): OpenStatus | null {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: RESTAURANT.timezone,
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((candidate) => candidate.type === type)?.value ?? "";

  const time = `${part("hour")}:${part("minute")}`;
  const index = OPENING_HOURS.findIndex(({ day }) => day === part("weekday"));
  const today = OPENING_HOURS[index];
  const tomorrow = OPENING_HOURS[(index + 1) % OPENING_HOURS.length];
  if (!today || !tomorrow) return null;

  if (time < today.open) {
    return { open: false, label: `Opens today at ${formatTime(today.open)}` };
  }
  if (time < today.close) {
    return { open: true, label: `Open until ${formatTime(today.close)}` };
  }
  return {
    open: false,
    label: `Opens tomorrow at ${formatTime(tomorrow.open)}`,
  };
}
