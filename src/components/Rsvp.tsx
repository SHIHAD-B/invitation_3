"use client";

import { useState } from "react";

type Answer = "yes" | "no";

const delay = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

const OPTIONS: { value: Answer; label: string }[] = [
  { value: "yes", label: "I will attend" },
  { value: "no", label: "Sorry, I can\u2019t make it" },
];

/** Attendance form. The answer is saved through /api/rsvp (one per name). */
export default function Rsvp() {
  const [name, setName] = useState("");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (sending || !name.trim() || !answer) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, attending: answer }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.error ?? "Something went wrong.");
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="rsvp js-reveal" style={delay(0)} aria-labelledby="rsvp-title">
      <h2 id="rsvp-title" className="rsvp__title">
        Confirm your attendance
      </h2>

      {sent ? (
        <div className="rsvp__done" role="status">
          <p className="rsvp__done-title">Thank you, {name.trim()}.</p>
          <p className="rsvp__done-text">
            {answer === "yes"
              ? "We are delighted that you will be with us, and we look forward to celebrating together."
              : "We are sorry you cannot join us, and we will keep you in our prayers."}
          </p>
          <button
            type="button"
            className="rsvp__link"
            onClick={() => setSent(false)}
          >
            Change my response
          </button>
        </div>
      ) : (
        <form
          className="rsvp__form"
          onSubmit={submit}
        >
          <label className="rsvp__field">
            <span className="rsvp__label">Your name</span>
            <input
              className="rsvp__input"
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Enter your full name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <fieldset className="rsvp__field rsvp__choices">
            <legend className="rsvp__label">Will you attend?</legend>
            {OPTIONS.map((o) => (
              <label key={o.value} className="rsvp__choice">
                <input
                  className="rsvp__radio"
                  type="radio"
                  name="attending"
                  value={o.value}
                  required
                  checked={answer === o.value}
                  onChange={() => setAnswer(o.value)}
                />
                <span className="rsvp__choice-box">{o.label}</span>
              </label>
            ))}
          </fieldset>

          <button
            className="rsvp__submit"
            type="submit"
            disabled={sending || !name.trim() || !answer}
          >
            {sending ? "Sending..." : "Confirm"}
          </button>

          <p className="guestbook__status" role="status" data-error={error ? "" : undefined}>
            {error}
          </p>
        </form>
      )}
    </section>
  );
}
