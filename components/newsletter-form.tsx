"use client";

import { FormEvent, useState } from "react";

export function NewsletterForm() {
  const [sent, setSent] = useState("");
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setSent(email);
  }

  if (sent) {
    return (
      <p className="mx-auto mt-8 text-sm font-semibold text-white" role="status">
        You&apos;re subscribed. We&apos;ll write to {sent}.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto mt-8 w-full max-w-xl" noValidate>
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center">
        <label className="sr-only" htmlFor="newsletter-email">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="cynthia@gmail.com"
          className="h-12 w-full rounded-full bg-white/10 px-5 text-sm text-white outline-none placeholder:text-white/45 sm:max-w-sm"
        />
        <button
          type="submit"
          className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-white px-8 text-sm font-semibold text-ink shadow-[4px_6px_0_var(--color-slate)] hover:bg-cream"
        >
          Subscribe
        </button>
      </div>
      {error ? <p className="mt-3 text-sm text-orange">{error}</p> : null}
    </form>
  );
}
