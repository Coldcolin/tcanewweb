"use client";

import { FormEvent, useState } from "react";

export function ContactForm({ variant = "card" }: { variant?: "card" | "journey" | "page" }) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const journey = variant === "journey" || variant === "page";
  const page = variant === "page";

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Write a message we can answer.");
      return;
    }
    setError("");
    setSent(true);
  }

  if (sent) {
    return (
      <p className="rounded-3xl bg-white p-6 font-semibold" role="status">
        Message sent. We&apos;ll reply by email.
      </p>
    );
  }

  const field = `mt-1 w-full border border-line px-4 py-3 ${
    journey ? "rounded-xl bg-white" : "rounded-2xl bg-cream"
  }`;
  const label = page ? "text-sm font-medium text-muted" : journey ? "text-sm font-medium text-navy" : "text-sm font-medium";

  return (
    <form onSubmit={onSubmit} className={journey ? "grid gap-4" : "grid gap-4 rounded-[2rem] bg-white p-6"} noValidate>
      {journey ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={label}>
            First Name
            <input name="firstName" className={field} autoComplete="given-name" />
          </label>
          <label className={label}>
            Last Name
            <input name="lastName" className={field} autoComplete="family-name" />
          </label>
        </div>
      ) : (
        <label className={label}>
          Name
          <input name="name" className={field} autoComplete="name" />
        </label>
      )}
      <label className={label}>
        {journey ? "Email Address" : "Email"}
        <input name="email" type="email" className={field} autoComplete="email" />
      </label>
      <label className={label}>
        Message
        <textarea name="message" className={`${field} ${journey ? "min-h-28" : "min-h-32"}`} />
      </label>
      {error ? <p className="text-sm text-orange-deep">{error}</p> : null}
      <button
        type="submit"
        className={
          journey
            ? "h-12 rounded-full bg-orange text-sm font-semibold text-white shadow-[4px_6px_0_var(--color-slate)]"
            : "w-fit rounded-full bg-orange px-5 py-3 text-sm font-semibold text-white"
        }
      >
        {journey ? "Send Message" : "Send message"}
      </button>
    </form>
  );
}
