"use client";

import { useState } from "react";
import Image from "next/image";
import { communityPage } from "@/lib/content";

const people = communityPage.alumni;

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 96 96" className="size-24" fill="none" aria-hidden>
      <g transform={direction === "right" ? "translate(96 0) scale(-1 1)" : undefined}>
        <circle cx="48" cy="48" r="45.2" stroke="currentColor" strokeWidth="2.4" />
        <path
          d="M60 48H34m0 0 15.5-15.5M34 48l15.5 15.5"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

export function AlumniPortraits() {
  const [index, setIndex] = useState(0);
  const visible = [0, 1].map((offset) => people[(index + offset) % people.length]);

  function step(direction: -1 | 1) {
    setIndex((current) => (current + direction + people.length) % people.length);
  }

  return (
    <div className="mt-10 grid items-center gap-6 lg:grid-cols-[0.72fr_1.28fr]">
      <div>
        <h3 className="text-5xl font-bold leading-none tracking-tight text-ink sm:text-6xl lg:text-7xl">
          {communityPage.alumniHighlight.split(" ").map((word) => (
            <span key={word} className="block">
              {word}
            </span>
          ))}
        </h3>
        <div className="mt-8 flex gap-3 text-slate">
          <button type="button" onClick={() => step(-1)} aria-label="Previous alumni">
            <ArrowIcon direction="left" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next alumni">
            <ArrowIcon direction="right" />
          </button>
        </div>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {visible.map((person) => (
          <li key={person.name} className="relative aspect-[774/956]">
            <Image
              src={person.image}
              alt={`${person.name}, ${person.title}`}
              fill
              sizes="(min-width: 640px) 28rem, 100vw"
              className="object-cover"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
