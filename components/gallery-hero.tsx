import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { galleryColumns, galleryPage } from "@/lib/content";

const solid =
  "inline-flex h-12 items-center justify-center rounded-full bg-orange px-6 text-sm font-semibold text-white shadow-[4px_6px_0_var(--color-slate)] hover:bg-orange-deep";
const outline =
  "inline-flex h-12 items-center justify-center rounded-full border border-line bg-white px-6 text-sm font-semibold text-navy hover:border-orange";

function Column({
  photos,
  motionClass,
  duration,
}: {
  photos: readonly string[];
  motionClass: string;
  duration: string;
}) {
  const loop = [...photos, ...photos];
  return (
    <div className="h-full overflow-hidden">
      <div className={`flex flex-col gap-3 ${motionClass}`} style={{ "--gallery-duration": duration } as CSSProperties}>
        {loop.map((src, index) => (
          <Image
            key={`${src}-${index}`}
            src={src}
            alt=""
            width={720}
            height={960}
            className="aspect-3/4 w-full rounded-[1.6rem] object-cover"
          />
        ))}
      </div>
    </div>
  );
}

export function GalleryHero() {
  return (
    <section className="overflow-hidden px-4 pt-10 pb-6 sm:px-8 lg:px-14 lg:pt-16">
      <div className="mx-auto grid max-w-360 items-center gap-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-10">
        <div>
          <p className="w-fit rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
            — {galleryPage.heroEyebrow} —
          </p>
          <h1 className="mt-5 text-[2rem] font-bold leading-[1.05] tracking-tight text-navy sm:text-5xl">
            {galleryPage.heroLead}
            <span className="mt-1 block text-orange">{galleryPage.heroAccent}</span>
          </h1>
          <p className="mt-4 max-w-sm text-[15px] leading-6 text-muted">{galleryPage.heroBody}</p>
          <div className="mt-6 flex max-w-sm flex-col gap-3">
            <a href="#moments" className={solid}>
              {galleryPage.heroPrimary}
            </a>
            <Link href="/community#overview" className={outline}>
              {galleryPage.heroSecondary}
            </Link>
          </div>
        </div>
        <div className="grid h-80 grid-cols-2 gap-3 overflow-hidden sm:h-112 lg:h-136 xl:grid-cols-3" aria-hidden>
          <Column photos={galleryColumns[0]} motionClass="gallery-rise" duration="34s" />
          <Column photos={galleryColumns[1]} motionClass="gallery-rise-reverse" duration="40s" />
          <div className="hidden h-full xl:block">
            <Column photos={galleryColumns[2]} motionClass="gallery-rise" duration="36s" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function GallerySpotlight() {
  return (
    <section className="px-4 py-12 sm:px-8 bg-white">
      <div className="mx-auto max-w-6xl">
        <p className="w-fit rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">— {galleryPage.spotlightEyebrow} —</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">{galleryPage.spotlightTitle}</h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-6 text-muted">{galleryPage.spotlightBody}</p>
        <div className="mt-8 grid overflow-hidden rounded-[1.75rem] bg-card-navy shadow-[0_24px_60px_color-mix(in_srgb,var(--color-ink)_12%,transparent)] md:grid-cols-[1.15fr_0.9fr]">
          <div className="relative min-h-72 md:min-h-full">
            <Image
              src="/images/gallery/fair-stage-group.jpg"
              alt="The Tech Fair team on stage under Shaping Africa's Digital Future"
              fill
              sizes="(min-width: 768px) 40rem, 100vw"
              className="object-cover object-[center_40%]"
            />
          </div>
          <div className="flex flex-col p-6 sm:p-8 lg:p-10">
            <p className="text-[11px] font-semibold tracking-[0.12em] text-white/60">
              {galleryPage.spotlightKicker}
            </p>
            <h3 className="mt-3 text-3xl font-bold leading-[1.1] tracking-tight whitespace-pre-line text-white">
              {galleryPage.spotlightFeatureTitle}
            </h3>
            <p className="mt-3 text-sm leading-6 text-[color-mix(in_srgb,color-mix(in_srgb,var(--color-cream)_70%,var(--color-gold))_68%,var(--color-muted))]">
              {galleryPage.spotlightFeatureBody}
            </p>
            <ul className="mt-6 grid grid-cols-3 gap-3">
              {galleryPage.spotlightStats.map((stat) => (
                <li key={stat.label} className="rounded-2xl bg-white/5 px-3 py-4">
                  <p className="text-xl font-bold tracking-tight text-white sm:text-2xl">{stat.value}</p>
                  <p className="mt-1 text-[11px] leading-4 text-white/55 sm:text-xs">{stat.label}</p>
                </li>
              ))}
            </ul>
            <Link
              href="/techfair"
              className={solid}
            >
              {galleryPage.spotlightCta}
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4">
                <path d="M14 5h5v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M19 5 10 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path
                  d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
