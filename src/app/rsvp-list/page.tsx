import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { listRsvps } from "@/lib/rsvps";

export const metadata: Metadata = {
  title: "RSVP list | Afreena K S & Shuhaib Babu",
  robots: { index: false, follow: false },
};

const formatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Kolkata",
});

async function List({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  await connection();

  // Optional: set RSVP_LIST_KEY in .env to require /rsvp-list?key=...
  const required = process.env.RSVP_LIST_KEY;
  if (required) {
    const { key } = await searchParams;
    if (key !== required) {
      return (
        <p className="rsvplist__empty">
          This page needs the private link. Please ask the couple for it.
        </p>
      );
    }
  }

  let rsvps;
  try {
    rsvps = await listRsvps();
  } catch {
    return <p className="rsvplist__empty">Could not load the responses. Please try again.</p>;
  }

  const yes = rsvps.filter((r) => r.attending === "yes");
  const no = rsvps.length - yes.length;

  return (
    <>
      <div className="rsvplist__stats">
        <div className="rsvplist__stat">
          <span className="rsvplist__stat-value">{yes.length}</span>
          <span className="rsvplist__stat-label">Attending</span>
        </div>
        <div className="rsvplist__stat">
          <span className="rsvplist__stat-value">{no}</span>
          <span className="rsvplist__stat-label">Can&rsquo;t make it</span>
        </div>
        <div className="rsvplist__stat">
          <span className="rsvplist__stat-value">{rsvps.length}</span>
          <span className="rsvplist__stat-label">Total</span>
        </div>
      </div>

      {rsvps.length === 0 ? (
        <p className="rsvplist__empty">No responses yet.</p>
      ) : (
        <ul className="rsvplist__list">
          {rsvps.map((r) => (
            <li key={r.id} className="rsvplist__item">
              <div className="rsvplist__who">
                <span className="rsvplist__name">{r.name}</span>
                <time className="rsvplist__time" dateTime={r.at}>
                  {formatter.format(new Date(r.at))}
                </time>
              </div>
              <span className="rsvplist__badge" data-answer={r.attending}>
                {r.attending === "yes" ? "Attending" : "Not attending"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function RsvpListPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <main className="rsvplist">
      <h1 className="rsvplist__title">RSVP list</h1>
      <p className="rsvplist__lead">Afreena K S &amp; Shuhaib Babu</p>
      <Suspense fallback={<p className="rsvplist__empty">Loading...</p>}>
        <List searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
