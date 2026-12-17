export const RESTAURANT = {
  name: "Lahori karahi",
  address: "824 Stockport road",
  tagline: "Love at First Bite",
  timezone: "Europe/London",
} as const;

interface DayHours {
  day: string;
  open: string;
  close: string;
}

/** Monday first, 24-hour local times. */
export const OPENING_HOURS: DayHours[] = [
  { day: "Monday", open: "12:00", close: "22:00" },
  { day: "Tuesday", open: "12:00", close: "22:00" },
  { day: "Wednesday", open: "12:00", close: "22:00" },
  { day: "Thursday", open: "12:00", close: "22:00" },
  { day: "Friday", open: "09:00", close: "22:00" },
  { day: "Saturday", open: "12:00", close: "22:00" },
  { day: "Sunday", open: "12:00", close: "22:00" },
];
