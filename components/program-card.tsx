import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Program, ProgramTone } from "@/lib/content";

const toneVar: Record<ProgramTone, string> = {
  gold: "var(--color-gold)",
  lilac: "var(--color-lilac)",
  orange: "var(--color-orange)",
  sage: "var(--color-sage)",
  sky: "var(--color-sky)",
  blush: "var(--color-blush)",
};

const icons: Record<string, string> = {
  frontend: "/images/frontendicon.png",
  backend: "/images/backendicon.png",
  "product-design": "/images/poducticon.png",
  "product-management": "/images/prodmanageicon.png",
  "data-analytics": "/images/dataanalicon.png",
  "quality-assurance": "/images/qaicon.png",
};

export function ProgramCard({
  program,
  heading = "h3",
  compact = false,
  showMeta = true,
}: {
  program: Program;
  heading?: "h2" | "h3";
  compact?: boolean;
  showMeta?: boolean;
}) {
  const dark = program.surface === "navy";
  const Title = heading;
  const icon = icons[program.slug];
  const tone = {
    "--tone": toneVar[program.tone],
    "--card-fill": dark ? "var(--color-ink)" : "white",
  } as CSSProperties;

  return (
    <article
      data-tone={program.tone}
      className={`program-card h-full min-w-0 rounded-[1.25rem] ${dark ? "" : "border border-line"}`}
      style={tone}
    >
      <div className={`flex h-full flex-col rounded-[14px] p-6 ${showMeta ? "min-h-104" : ""} ${compact ? "lg:max-xl:min-h-0 lg:max-xl:p-4" : ""} ${dark ? "bg-ink text-white" : "bg-white text-ink"}`}>
        {icon ? (
          <Image src={icon} alt="" width={126} height={126} className="h-11 w-11" />
        ) : null}
        <Title className={`mt-5 text-2xl font-bold ${compact ? "lg:max-xl:text-lg" : ""}`}>{program.title}</Title>
        <p className={`mt-8 text-base ${compact ? "lg:max-xl:mt-4 lg:max-xl:text-sm lg:max-xl:leading-5" : ""} ${dark ? "text-white/60" : "text-muted"}`}>{program.stack}</p>
        <p className={`font-lexend mt-8 mb-5 text-base font-semibold leading-6 ${compact ? "lg:max-xl:mt-4 lg:max-xl:mb-3 lg:max-xl:text-sm lg:max-xl:leading-5" : ""} ${dark ? "text-white/90" : "text-ink/80"}`}>{program.summary}</p>
        {showMeta ? (
          <div className={`mt-auto border-t-2 pt-4 ${dark ? "border-white/50" : "border-line"}`}>
            <p className={`flex flex-wrap items-center justify-around gap-x-4 gap-y-2 font-bold text-xs ${dark ? "text-white/90" : "text-muted"}`}>
              <span className="inline-flex items-center gap-1.5 text-xs">
                <ClockIcon />
                {program.duration}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs">
                <BookIcon />
                {program.level}
              </span>
            </p>
          </div>
        ) : null}
        <Link
          href={`/programs/${program.slug}`}
          className={`program-button inline-flex h-11 w-full items-center justify-center rounded-full text-sm font-semibold ${showMeta ? "mt-4" : "mt-auto"}`}
        >
          View Program
        </Link>
      </div>
    </article>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 4.8V8l2.2 1.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function BookIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" aria-hidden>
      <path
        d="M8 4.1C6.7 3.2 5.1 2.9 3.2 3.2v9.2c1.9-.3 3.5 0 4.8.9 1.3-.9 2.9-1.2 4.8-.9V3.2c-1.9-.3-3.5 0-4.8.9Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M8 4.1v9.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
