"use client";

import Image from "next/image";
import { useState } from "react";
import { quotes } from "@/lib/content";

const visibleCount = Math.min(3, quotes.length);

const placements = [
  {
    shift: "ml-auto w-full sm:w-[88%] sm:max-w-[80rem] sm:mr-[2%]",
    bubble: "sm:-rotate-[7deg]",
    portrait: "sm:rotate-[7deg]",
    anchor: "right" as const,
  },
  {
    shift: "mr-auto w-full sm:w-[80%] sm:max-w-[72rem]",
    bubble: "sm:rotate-[2deg]",
    portrait: "sm:-rotate-[2deg]",
    anchor: "left" as const,
  },
  {
    shift: "ml-auto w-full sm:w-[86%] sm:max-w-[78rem]",
    bubble: "sm:rotate-[6deg]",
    portrait: "sm:-rotate-[6deg]",
    anchor: "right" as const,
  },
];

function Tail({ side }: { side: "left" | "right" }) {
  const large = <span className="size-3.5 rounded-full bg-white/30" />;
  const small = <span className="size-2 rounded-full bg-white/20" />;
  return (
    <span className={`flex shrink-0 items-center gap-1.5 ${side === "right" ? "-rotate-45" : "rotate-45"}`} aria-hidden>
      {large}
      {small}
    </span>
  );
}

function Portrait({ src, tilt }: { src: string; tilt: string }) {
  return (
    <span className={`inline-flex shrink-0 ${tilt}`}>
      <Image
        src={src}
        alt=""
        width={90}
        height={90}
        className="size-16 rounded-full object-cover sm:size-20"
      />
    </span>
  );
}

export function GraduateCarousel() {
  const [index, setIndex] = useState(0);
  const visible = Array.from({ length: visibleCount }, (_, offset) => quotes[(index + offset) % quotes.length]);

  return (
    <div className="mx-auto px-6 sm:px-30">
      <p className="mx-auto w-fit rounded-full border border-orange px-4 py-1 text-xs font-medium text-orange">
        — Testimonials —
      </p>
      <h2 className="mt-4 text-center text-3xl font-bold tracking-tight sm:text-4xl">Hear From Our Graduates</h2>
      <ul key={index} className="mt-16 flex flex-col gap-6 motion-safe:animate-[rise_0.45s_cubic-bezier(0.22,1,0.36,1)]">
        {visible.map((quote, offset) => {
          const place = placements[offset % placements.length];
          const onRight = place.anchor === "right";
          return (
            <li key={quote.name} className={`pb-20 ${place.shift}`}>
              <div className={`relative origin-center ${place.bubble}`}>
                <blockquote className="rounded-3xl border border-white/15 bg-[linear-gradient(180deg,color-mix(in_srgb,white_16%,transparent),color-mix(in_srgb,white_7%,transparent))] px-6 py-5 text-left shadow-[inset_0_1px_0_color-mix(in_srgb,white_35%,transparent)] backdrop-blur-md sm:rounded-[5rem] sm:px-8 sm:py-6">
                  <p className="text-sm leading-6 text-white sm:text-base sm:leading-7">“{quote.quote}”</p>
                  <footer className="mt-3">
                    <p className="text-sm font-semibold text-orange">
                      {quote.name} - {quote.cohort}
                    </p>
                    <p className="text-sm text-white/85">{quote.role}</p>
                  </footer>
                </blockquote>
                <span className={`absolute -bottom-2 sm:-bottom-3 ${onRight ? "right-10 sm:right-16" : "left-10 sm:left-16"}`}>
                  <Tail side={place.anchor} />
                </span>
                <span className={`absolute -bottom-14 sm:-bottom-[4.5rem] ${onRight ? "-right-1 sm:-right-2" : "-left-1 sm:-left-2"}`}>
                  <Portrait src={quote.image} tilt={place.portrait} />
                </span>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-16 flex items-center justify-center gap-1.5">
        {quotes.map((quote, dot) => {
          const active = dot === index;
          return (
            <button
              key={quote.name}
              type="button"
              aria-label={`Show testimonials starting with ${quote.name}`}
              aria-current={active ? "true" : undefined}
              onClick={() => setIndex(dot)}
              className="inline-flex h-8 items-center justify-center px-1"
            >
              <span className={active ? "h-2 w-8 rounded-full bg-orange" : "size-2 rounded-full bg-white/35"} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
