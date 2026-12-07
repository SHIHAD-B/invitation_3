import { eventDay, eventMonth, eventTime, eventWeekday, EVENT } from "@/lib/event";

/**
 * The reception date block shown on the pinned screen once the rings have
 * joined. Each `data-stage` element is faded in by <Union /> while scrolling.
 */
export default function ReceptionDate() {
  return (
    <div className="reception">
      <p className="reception__eyebrow" data-stage="0">
        The reception will take place at:
      </p>

      <div className="reception__when" data-stage="1">
        <span>{eventWeekday}</span>
        <i className="reception__bar" aria-hidden="true" />
        <span>{eventTime}</span>
      </div>

      <p className="reception__day" data-stage="2">
        {eventDay}
      </p>

      <p className="reception__month" data-stage="3">
        {eventMonth} <span>{EVENT.year}</span>
      </p>
    </div>
  );
}
