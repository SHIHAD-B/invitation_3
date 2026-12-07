import {
  EVENT,
  eventMonth,
  eventTime,
  eventWeekday,
  monthLength,
  monthStart,
} from "@/lib/event";

const WEEK = ["S", "M", "T", "W", "T", "F", "S"];
const WEEK_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/** Month grid with the reception day marked. */
export default function Calendar() {
  const cells: (number | null)[] = [
    ...Array<null>(monthStart).fill(null),
    ...Array.from({ length: monthLength }, (_, i) => i + 1),
  ];
  while (cells.length % 7) cells.push(null);

  const rows: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));

  return (
    <section className="calendar js-reveal" style={delay(0)} aria-labelledby="calendar-title">
      <h2 id="calendar-title" className="calendar__month">
        {eventMonth} <span>{EVENT.year}</span>
      </h2>

      <table className="calendar__table">
        <thead>
          <tr>
            {WEEK.map((d, i) => (
              <th key={i} scope="col" abbr={WEEK_NAMES[i]}>
                {d}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((day, c) =>
                day === null ? (
                  <td key={c} />
                ) : day === EVENT.day ? (
                  <td key={c} aria-current="date">
                    <span className="calendar__mark">
                      {day}
                      <span className="sr-only"> reception day</span>
                    </span>
                  </td>
                ) : (
                  <td key={c}>{day}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>

      <p className="calendar__note">
        {eventWeekday}, {EVENT.day} {eventMonth} &middot; {eventTime}
      </p>
    </section>
  );
}
