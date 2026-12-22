"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { galleryMoments, galleryPage, type GalleryMoment } from "@/lib/content";

const pageSize = 18;

// Figma rhythm (5-col grid): wide+narrow, narrow+wide, full, full, wide+narrow, narrow+wide — repeats every 10.
const tileSpans = [
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "sm:col-span-2 lg:col-span-5",
  "sm:col-span-2 lg:col-span-5",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
];

type Filter = (typeof galleryPage.filters)[number];

export function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>("All Moments");
  const [cohort, setCohort] = useState("All cohorts");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [sortOpen, setSortOpen] = useState(false);
  const [visible, setVisible] = useState(pageSize);
  const [active, setActive] = useState<GalleryMoment | null>(null);
  const reduce = useReducedMotion();
  const stripRef = useRef<HTMLDivElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  const cohorts = useMemo(() => {
    const names = new Set<string>();
    for (const moment of galleryMoments) {
      if (moment.cohort) names.add(moment.cohort);
    }
    return ["All cohorts", ...[...names].sort((a, b) => cohortRank(a) - cohortRank(b) || a.localeCompare(b))];
  }, []);

  const inCohort = useMemo(() => {
    if (cohort === "All cohorts") return galleryMoments;
    return galleryMoments.filter((moment) => moment.cohort === cohort);
  }, [cohort]);

  const moments = useMemo(() => {
    if (filter === "All Moments") return inCohort;
    return inCohort.filter((moment) => moment.category === filter);
  }, [filter, inCohort]);

  const shown = moments.slice(0, visible);

  useEffect(() => {
    if (!sortOpen) return;
    function onPointer(event: MouseEvent) {
      if (!sortRef.current?.contains(event.target as Node)) setSortOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setSortOpen(false);
    }
    window.addEventListener("mousedown", onPointer);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onPointer);
      window.removeEventListener("keydown", onKey);
    };
  }, [sortOpen]);

  function chooseFilter(next: Filter) {
    setFilter(next);
    setVisible(pageSize);
  }

  function chooseCohort(next: string) {
    setCohort(next);
    setSortOpen(false);
    setVisible(pageSize);
  }

  function scrollTabs() {
    const strip = stripRef.current;
    if (!strip) return;
    const atEnd = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 8;
    strip.scrollTo({ left: atEnd ? 0 : strip.scrollLeft + 220, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <div>
      <p className="w-fit rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
        — {galleryPage.eyebrow} —
      </p>
      <h2 className="mt-4 max-w-xl text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl">{galleryPage.title}</h2>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <p className="max-w-2xl leading-7 text-muted">{galleryPage.body}</p>
        <p className="shrink-0 text-sm text-muted">
          Showing {shown.length} of {moments.length} moments
        </p>
      </div>

      <div className="mt-6 flex items-center gap-1 rounded-full bg-card-navy p-1">
        <div
          ref={stripRef}
          className="flex min-w-0 flex-1 gap-0.5 overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Moments"
        >
          {galleryPage.filters.map((item) => {
            const selected = item === filter;
            const count = item === "All Moments" ? inCohort.length : inCohort.filter((moment) => moment.category === item).length;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => chooseFilter(item)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold leading-none ${
                  selected ? "bg-orange text-white" : "text-white hover:bg-white/10"
                }`}
              >
                {item}
                <span
                  className={`inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full px-1 text-[11px] font-bold leading-none ${
                    selected ? "bg-white/35 text-white" : "bg-black/55 text-white/80"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={scrollTabs}
          aria-label="Show more categories"
          className="grid size-8 shrink-0 place-items-center rounded-full text-white/80 hover:bg-white/10 hover:text-white"
        >
          <Chevron />
        </button>

        <span className="mx-1 hidden h-5 w-px shrink-0 bg-white/20 sm:block" aria-hidden />

        <div ref={sortRef} className="relative shrink-0">
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={sortOpen}
            onClick={() => setSortOpen((open) => !open)}
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-1.5 text-[13px] font-semibold leading-none text-white"
          >
            Sort: {cohort}
            <Caret open={sortOpen} />
          </button>
          {sortOpen ? (
            <ul
              role="listbox"
              aria-label="Cohort"
              className="absolute right-0 z-20 mt-2 min-w-44 overflow-hidden rounded-2xl bg-card-navy py-1 shadow-[0_16px_40px_color-mix(in_srgb,black_35%,transparent)]"
            >
              {cohorts.map((item) => (
                <li key={item} role="presentation">
                  <button
                    type="button"
                    role="option"
                    aria-selected={item === cohort}
                    onClick={() => chooseCohort(item)}
                    className={`block w-full px-4 py-2 text-left text-sm font-semibold ${
                      item === cohort ? "bg-orange text-white" : "text-white/85 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-0.5 pl-1">
          <button
            type="button"
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            onClick={() => setView("grid")}
            className={`grid size-8 place-items-center rounded-lg ${view === "grid" ? "text-orange" : "text-white/55 hover:text-white"}`}
          >
            <GridIcon />
          </button>
          <button
            type="button"
            aria-label="List view"
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
            className={`grid size-8 place-items-center rounded-lg ${view === "list" ? "text-orange" : "text-white/55 hover:text-white"}`}
          >
            <ListIcon />
          </button>
        </div>
      </div>

      <ul className={view === "grid" ? "mt-8 grid auto-rows-[16rem] gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-10 lg:auto-rows-[29rem]" : "mt-8 flex flex-col gap-3"}>
        <AnimatePresence mode="popLayout">
          {shown.map((moment, index) => {
            return (
              <MomentCard
                key={moment.src}
                moment={moment}
                view={view}
                className={view === "list" ? "" : tileSpans[index % tileSpans.length]}
                reduce={Boolean(reduce)}
                onOpen={() => setActive(moment)}
              />
            );
          })}
        </AnimatePresence>
      </ul>

      {shown.length === 0 ? <p className="mt-8 text-sm text-muted">No moments in this filter yet.</p> : null}

      {visible < moments.length ? (
        <div className="mt-10 flex flex-col items-center">
          <button
            type="button"
            onClick={() => setVisible((count) => count + pageSize)}
            className="inline-flex items-center gap-1.5 rounded-full bg-card-navy px-5 py-2.5 text-sm font-semibold text-white"
          >
            Show More Moments
            <Caret open={false} />
          </button>
          <div
            className="mt-4 h-1.5 w-56 overflow-hidden rounded-full bg-card-navy sm:w-64"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={moments.length}
            aria-valuenow={shown.length}
            aria-label="Moments viewed"
          >
            <div
              className={`h-full rounded-full bg-orange ${reduce ? "" : "transition-[width] duration-300"}`}
              style={{ width: `${moments.length ? (shown.length / moments.length) * 100 : 0}%` }}
            />
          </div>
          <p className="mt-3 text-sm text-muted">
            You have viewed {shown.length} of {moments.length} moments
          </p>
        </div>
      ) : null}

      {active ? <MomentDialog moment={active} onClose={() => setActive(null)} /> : null}
    </div>
  );
}

function cohortRank(name: string) {
  const value = Number(name.replace(/\D/g, ""));
  return Number.isFinite(value) ? value : 0;
}

function MomentCard({
  moment,
  view,
  className,
  reduce,
  onOpen,
}: {
  moment: GalleryMoment;
  view: "grid" | "list";
  className: string;
  reduce: boolean;
  onOpen: () => void;
}) {
  const video = moment.kind === "video";
  return (
    <motion.li
      layout
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, y: 8 }}
      transition={{ duration: reduce ? 0 : 0.35 }}
      className={
        view === "list"
          ? "relative h-36 overflow-hidden rounded-[1.4rem] bg-charcoal sm:h-40"
          : `relative min-h-64 overflow-hidden rounded-[1.4rem] ${className}`
      }
    >
      <button type="button" onClick={onOpen} className="absolute inset-0 z-10 text-left">
        <span className="sr-only">Open {moment.caption}</span>
      </button>
      <div className={view === "list" ? "grid h-full grid-cols-[9.5rem_1fr] sm:grid-cols-[16rem_1fr]" : "pointer-events-none absolute inset-0"}>
        <div className={view === "list" ? "relative min-h-40 sm:min-h-full" : "absolute inset-0"}>
          {moment.poster || !video ? (
            <Image
              src={video ? moment.poster! : moment.src}
              alt=""
              fill
              className="object-cover"
              sizes={view === "list" ? "16rem" : "(min-width: 1024px) 50vw, 100vw"}
            />
          ) : (
            <span className="absolute inset-0 bg-charcoal" />
          )}
          {video ? (
            <span className="absolute top-4 left-4 grid size-10 place-items-center rounded-full bg-black/55 text-white">
              <PlayIcon />
            </span>
          ) : null}
        </div>
        {view === "grid" ? <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-charcoal via-charcoal/55 to-transparent" /> : null}
        <div className={view === "list" ? "relative flex flex-col justify-end p-4 pr-10 sm:p-5" : "absolute inset-x-0 bottom-0 p-4 sm:p-5"}>
          <Arrow className={view === "list" ? "absolute top-4 right-4 size-4 text-white" : "absolute top-0 right-4 size-4 text-white"} />
          <p className="pr-6 text-base font-bold leading-snug text-white">{moment.caption}</p>
          <p className="mt-1 text-sm leading-5 text-white/75">{moment.detail}</p>
        </div>
      </div>
    </motion.li>
  );
}

function MomentDialog({ moment, onClose }: { moment: GalleryMoment; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 p-4" role="presentation" onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={moment.caption}
        className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-[1.4rem] bg-charcoal shadow-[0_24px_60px_color-mix(in_srgb,black_45%,transparent)]"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full bg-black/55 text-white"
        >
          <span className="sr-only">Close</span>
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        </button>
        <div className="relative aspect-video max-h-[70vh] w-full bg-black">
          {moment.kind === "video" ? (
            <video src={moment.src} poster={moment.poster} controls autoPlay className="h-full max-h-[70vh] w-full bg-black object-contain" />
          ) : (
            <Image src={moment.src} alt={moment.alt} fill className="object-contain" sizes="64rem" />
          )}
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-lg font-bold text-white">{moment.caption}</p>
          <p className="mt-1 text-sm leading-6 text-white/75">{moment.detail}</p>
        </div>
      </div>
    </div>
  );
}

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Caret({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.4" />
      <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.4" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.4" />
      <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.4" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 translate-x-px" fill="currentColor" aria-hidden>
      <path d="M8 5.5v13l11-6.5-11-6.5Z" />
    </svg>
  );
}

function Arrow({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
