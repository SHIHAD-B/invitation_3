/** Reception details, used by the date block, countdown and calendar. */
export const EVENT = {
  year: 2027,
  month: 0, // January (0-based)
  day: 2,
  hour: 11,
  minute: 30,
} as const;

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Built from local parts, so the weekday never shifts with the time zone. */
export const eventDate = new Date(
  EVENT.year,
  EVENT.month,
  EVENT.day,
  EVENT.hour,
  EVENT.minute,
);

export const eventWeekday = WEEKDAYS[eventDate.getDay()];
export const eventMonth = MONTHS[EVENT.month];
export const eventDay = String(EVENT.day).padStart(2, "0");
export const eventTime = `${((EVENT.hour + 11) % 12) + 1}:${String(
  EVENT.minute,
).padStart(2, "0")} ${EVENT.hour < 12 ? "AM" : "PM"}`;

/** Day of week (0 = Sunday) the month starts on, and its length. */
export const monthStart = new Date(EVENT.year, EVENT.month, 1).getDay();
export const monthLength = new Date(EVENT.year, EVENT.month + 1, 0).getDate();

/** Reception venue. Coordinates are from the shared Google Maps place link. */
export const VENUE = {
  name: "Maliyakkal Garden Auditorium",
  address: "Ottappalam Mannarkkad Rd, Ottapalam, Keralam 679101",
  /** Name shown on the map pin */
  label: "Maliyakkal Garden Auditorium, Ottappalam Mannarkkad Rd",
  lat: 10.7737324,
  lng: 76.3910329,
} as const;
