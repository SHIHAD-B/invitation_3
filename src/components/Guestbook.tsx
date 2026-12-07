"use client";

import { useEffect, useRef, useState } from "react";

type Wish = { id: string; name: string; message: string; at: string };

const NAME_MAX = 60;
const MESSAGE_MAX = 500;

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

/** Guest book: leave a dua or wishes, and read what others wrote. */
export default function Guestbook() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [wishes, setWishes] = useState<Wish[] | null>(null);
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [thanks, setThanks] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // the wishes open in a modal <dialog> (focus trap, Esc to close)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    if (!open) return;

    // keep the page behind the modal from scrolling
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    let active = true;
    fetch("/api/wishes")
      .then((r) => (r.ok ? r.json() : []))
      .then((data: Wish[]) => active && setWishes(Array.isArray(data) ? data : []))
      .catch(() => active && setWishes([]));
    return () => {
      active = false;
    };
  }, []);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (sending || !name.trim() || !message.trim()) return;
    setSending(true);
    setError("");
    setThanks(false);
    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Something went wrong.");
      setWishes((list) => [data as Wish, ...(list ?? [])]);
      setMessage("");
      setThanks(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSending(false);
    }
  }

  const count = wishes?.length ?? 0;

  return (
    <section className="guestbook js-reveal" style={delay(0)} aria-labelledby="guestbook-title">
      <h2 id="guestbook-title" className="guestbook__title">
        Guest book
      </h2>
      <p className="guestbook__lead">
        Leave your dua or wishes for the couple.
      </p>

      <form className="guestbook__form" onSubmit={send}>
        <label className="guestbook__field">
          <span className="guestbook__label">Your name</span>
          <input
            className="guestbook__input"
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Enter your name"
            maxLength={NAME_MAX}
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label className="guestbook__field">
          <span className="guestbook__label">Your dua or wishes</span>
          <textarea
            className="guestbook__input guestbook__textarea"
            name="message"
            rows={4}
            placeholder="Write your dua or wishes"
            maxLength={MESSAGE_MAX}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <span className="guestbook__count" aria-hidden="true">
            {message.length}/{MESSAGE_MAX}
          </span>
        </label>

        <button
          className="guestbook__submit"
          type="submit"
          disabled={sending || !name.trim() || !message.trim()}
        >
          {sending ? "Sending..." : "Send wishes"}
        </button>

        <p className="guestbook__status" role="status" data-error={error ? "" : undefined}>
          {error || (thanks ? "Thank you! Your wishes have been sent." : "")}
        </p>
      </form>

      <button
        type="button"
        className="guestbook__toggle"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        Show wishes
        {wishes !== null && <span> ({count})</span>}
      </button>

      <dialog
        ref={dialogRef}
        className="wishes-modal"
        aria-labelledby="wishes-modal-title"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // a click on the dimmed backdrop (the dialog element itself) closes it
          if (e.target === e.currentTarget) setOpen(false);
        }}
      >
        <header className="wishes-modal__head">
          <h3 id="wishes-modal-title" className="wishes-modal__title">
            Wishes{wishes !== null && <span> ({count})</span>}
          </h3>
          <button
            type="button"
            className="wishes-modal__close"
            aria-label="Close wishes"
            onClick={() => setOpen(false)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </header>

        <ul className="guestbook__list">
          {wishes === null ? (
            <li className="guestbook__empty">Loading...</li>
          ) : count === 0 ? (
            <li className="guestbook__empty">
              No wishes yet. Be the first to write one.
            </li>
          ) : (
            wishes.map((w) => (
              <li key={w.id} className="guestbook__wish">
                <p className="guestbook__wish-text">{w.message}</p>
                <p className="guestbook__wish-by">
                  <span>{w.name}</span>
                  <time dateTime={w.at}>{formatDate(w.at)}</time>
                </p>
              </li>
            ))
          )}
        </ul>
      </dialog>
    </section>
  );
}
