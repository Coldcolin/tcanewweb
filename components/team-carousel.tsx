"use client";

import Image from "next/image";
import { useState } from "react";
import { people } from "@/lib/content";

const pageSize = 6;

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d={direction === "left" ? "M14 6 8 12l6 6" : "M10 6l6 6-6 6"} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TeamCarousel() {
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(people.length / pageSize);
  const visible = people.slice(page * pageSize, page * pageSize + pageSize);

  function show(next: number) {
    setPage((next + pageCount) % pageCount);
  }

  return (
    <div>
      <ul
        key={page}
        className="mx-auto mt-10 grid gap-4 motion-safe:animate-[rise_0.45s_cubic-bezier(0.22,1,0.36,1)] md:grid-cols-3"
      >
        {visible.map((person) => (
          <li key={person.firstName + person.lastName} className={`rounded-[1.6rem] p-6 ${person.tint}`}>
            <h3 className="text-3xl font-extrabold leading-tight">{person.firstName}</h3>
            <h3 className="text-3xl font-extrabold leading-tight">{person.lastName}</h3>
            <p className="mt-1 text-xl text-muted">{person.role}</p>
            <div className="relative mt-5 aspect-4/3 overflow-hidden rounded-2xl">
              <Image
                src={person.image}
                alt={person.firstName + " " + person.lastName}
                fill
                sizes="(min-width: 768px) 20rem, 100vw"
                className="object-cover object-center"
              />
            </div>
          </li>
        ))}
      </ul>
      <div className="mx-auto mt-10 flex max-w-5xl items-center justify-between">
        <button
          type="button"
          aria-label="Previous team members"
          onClick={() => show(page - 1)}
          className="inline-flex size-12 items-center justify-center rounded-2xl bg-white text-ink shadow-[4px_4px_0_var(--color-ink)]"
        >
          <Chevron direction="left" />
        </button>
        <div className="flex items-center gap-2">
          {Array.from({ length: pageCount }, (_, index) => {
            const active = index === page;
            return (
              <button
                key={index}
                type="button"
                aria-label={`Show team page ${index + 1}`}
                aria-current={active ? "true" : undefined}
                onClick={() => show(index)}
                className="inline-flex h-8 items-center justify-center px-1"
              >
                <span className={active ? "h-2 w-8 rounded-full bg-ink" : "h-2 w-6 rounded-full bg-slate/20"} />
              </button>
            );
          })}
        </div>
        <button
          type="button"
          aria-label="Next team members"
          onClick={() => show(page + 1)}
          className="inline-flex size-12 items-center justify-center rounded-2xl bg-white text-ink shadow-[4px_4px_0_var(--color-ink)]"
        >
          <Chevron direction="right" />
        </button>
      </div>
    </div>
  );
}
