"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { techFairPage } from "@/lib/content";

const tabs = [
  {
    id: "showcase",
    label: "Startup Showcase",
    caption: "Startup showcase Pictures:",
    src: "/images/techfair/speaker-panel.jpg",
    alt: "A panel on the Tech Fair stage during the startup showcase",
    quote:
      "Explore the next wave of tech solutions. Graduates unveil capstone projects, startup pitches, and ideas to industry leaders and hiring companies.",
  },
  {
    id: "general",
    label: "General Event",
    caption: "General event Pictures:",
    src: "/images/techfair/gallery-general.jpg",
    alt: "Attendees working together in front of the Tech Fair Africa backdrop",
    quote:
      "Step into the crowd. Experience the vibrant energy, networking, and community collaboration that defines our flagship annual event.",
  },
  {
    id: "speakers",
    label: "Speakers",
    caption: "Speakers Pictures:",
    src: "/images/techfair/stage.jpg",
    alt: "Speakers and the team on stage at the Tech Fair",
    quote:
      "Feel the energy of Africa's tech ecosystem. Watch the highlights from our speakers, workshops, panel sessions, and startup showcase.",
  },
] as const;

export function TechFairGallery() {
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("general");
  const index = Math.max(0, tabs.findIndex((item) => item.id === active));
  const tab = tabs[index];

  function step(direction: number) {
    setActive(tabs[(index + direction + tabs.length) % tabs.length].id);
  }

  return (
    <section className="bg-cream px-4 py-16 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">{techFairPage.galleryTitle}</h2>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-full bg-white p-1" role="tablist" aria-label="Gallery">
            {tabs.map((item) => {
              const selected = item.id === active;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(item.id)}
                  className={`rounded-full px-3 py-2 text-xs font-semibold sm:px-4 sm:text-sm ${
                    selected ? "bg-orange text-white" : "text-navy hover:text-orange"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <Link href="/gallery" className="text-sm font-semibold text-orange">
            See more in Gallery
          </Link>
        </div>
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-10">
          <div className="relative border-l-12 border-gold pt-4 pl-5 sm:pt-5 sm:pl-6">
            <span aria-hidden className="absolute top-0 -left-3 right-0 h-[0.5px] bg-ink lg:-right-10" />
            <p className="text-xs text-muted">{tab.caption}</p>
            <p className="mt-3 text-2xl font-bold leading-[1.2] tracking-tight text-ink sm:text-[1.7rem]">{tab.quote}</p>
          </div>
          <div className="relative">
            <Image
              src={tab.src}
              alt={tab.alt}
              width={1800}
              height={1012}
              className="h-auto w-full object-cover"
            />
            <div className="absolute right-3 bottom-3 flex gap-2">
              <button
                type="button"
                aria-label="Previous picture"
                onClick={() => step(-1)}
                className="flex size-9 items-center justify-center rounded-lg border border-white/80 bg-white/85 text-navy"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <path d="M15 6 9 12l6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next picture"
                onClick={() => step(1)}
                className="flex size-9 items-center justify-center rounded-lg border border-white/80 bg-white/85 text-navy"
              >
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                  <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
