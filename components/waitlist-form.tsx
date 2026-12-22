"use client";

import { FormEvent, useState } from "react";
import { programs } from "@/lib/content";

export function WaitlistForm() {
  const [sent, setSent] = useState("");
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setSent(email);
  }

  if (sent) {
    return <p className="rounded-3xl bg-white p-6" role="status">You&apos;re on the waitlist. We&apos;ll write to {sent}.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-[2rem] bg-white p-6" noValidate>
      <label className="text-sm font-medium">
        Email
        <input name="email" type="email" className="mt-1 w-full rounded-2xl border border-line bg-cream px-4 py-3" autoComplete="email" />
      </label>
      <label className="text-sm font-medium">
        Track you&apos;re watching
        <select name="track" className="mt-1 w-full rounded-2xl border border-line bg-cream px-4 py-3">
          <option>Not sure yet</option>
          {programs.map((program) => (
            <option key={program.slug}>{program.title}</option>
          ))}
        </select>
      </label>
      {error ? <p className="text-sm text-orange-deep">{error}</p> : null}
      <button type="submit" className="w-fit rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white">
        Join waitlist
      </button>
    </form>
  );
}
