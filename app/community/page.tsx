import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { communityPage } from "@/lib/content";
import { AlumniPortraits } from "@/components/alumni-portraits";
import { NewsletterBand } from "@/components/newsletter-band";

export const metadata: Metadata = {
  title: "Community",
  description: "A network of builders, mentors, and graduates at The Curve Africa.",
};

const solid =
  "inline-flex h-12 w-full items-center justify-center rounded-full bg-orange px-6 text-sm font-semibold text-white shadow-[4px_6px_0_var(--color-slate)] hover:bg-orange-deep";
const outline =
  "inline-flex h-12 w-full items-center justify-center rounded-full border border-line bg-white px-6 text-sm font-semibold text-navy hover:border-orange";

export default function CommunityPage() {
  return (
    <div>
      <section className="mx-auto grid max-w-[90rem] items-center gap-8 px-4 py-10 sm:px-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-12 lg:px-14 lg:py-16">
        <div className="w-full max-w-[22rem]">
          <p className="w-fit rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
            — {communityPage.eyebrow} —
          </p>
          <h1 className="mt-5 text-[1.7rem] font-bold leading-[1.08] tracking-tight text-navy sm:text-[2.15rem]">
            <span className="block whitespace-nowrap">{communityPage.titleLead}</span>
            <span className="block whitespace-nowrap">{communityPage.titleSecond}</span>
            <span className="block whitespace-nowrap text-orange">{communityPage.titleAccent}</span>
          </h1>
          <p className="mt-4 max-w-[18.2rem] text-[15px] leading-6 text-muted">{communityPage.body}</p>
          <div className="mt-6 flex w-full flex-col gap-3">
            <Link href="/gallery" className={solid}>
              Explore Gallery
            </Link>
            <a href="#overview" className={outline}>
              Discover Our Learning Experience
            </a>
          </div>
        </div>
        <ul className="flex h-72 min-w-0 gap-3 sm:h-[26rem] lg:h-[32rem]">
          {communityPage.photos.map((photo) => (
            <li
              key={photo.src}
              className="relative min-w-0 shrink grow basis-0 overflow-hidden rounded-[1.5rem] transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:hover:grow-[2.4]"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={800}
                height={1200}
                className={photo.position}
                priority
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-2/5 bg-gradient-to-t from-charcoal/80 via-charcoal/35 to-transparent"
              />
            </li>
          ))}
        </ul>
      </section>

      <section id="overview" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-8 sm:px-8">
        <p className="mx-auto w-fit rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
          — {communityPage.overviewEyebrow} —
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl text-center text-3xl font-bold leading-tight text-navy sm:text-4xl">
          {communityPage.overviewTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center leading-7 text-muted">{communityPage.overviewBody}</p>
        <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="relative flex min-h-[22rem] items-center justify-center overflow-hidden rounded-[1.8rem] bg-charcoal">
            <div className="absolute left-5 top-5 flex">
              <Image
                src="/images/photo (1).png"
                alt=""
                width={72}
                height={72}
                className="size-9 rounded-full border-2 border-charcoal object-cover"
              />
              <Image
                src="/images/photo (2).png"
                alt=""
                width={72}
                height={72}
                className="-ml-3 size-9 rounded-full border-2 border-charcoal object-cover"
              />
            </div>
            <div className="flex items-center gap-4">
              <span className="block h-20 w-10 overflow-hidden">
                <Image
                  src="/images/TheCurveLogo.png"
                  alt=""
                  width={344}
                  height={207}
                  className="h-20 w-auto max-w-none mix-blend-screen object-left"
                />
              </span>
              <p className="text-4xl font-bold leading-[0.95] text-gold sm:text-5xl">
                The Curve
                <br />
                Alumni
              </p>
            </div>
            <span className="absolute inset-0 grid place-items-center">
              <svg viewBox="0 0 24 24" className="size-20 text-white drop-shadow-[0_8px_16px_rgba(0,0,0,0.35)]" aria-hidden>
                <path
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  d="M8.4 5.6c-.85-.55-2 .05-2 1.1v10.6c0 1.05 1.15 1.65 2 1.1l8.6-5.3c.75-.45.75-1.75 0-2.2L8.4 5.6Z"
                />
              </svg>
            </span>
          </div>
          <ul className="grid gap-3">
            {communityPage.values.map((value) => (
              <li key={value.title} className={`rounded-2xl px-5 py-4 ${value.tone}`}>
                <h3 className="text-2xl font-bold leading-7 text-navy">{value.title}</h3>
                <p className="mt-1 text-sm leading-6 text-navy/80">{value.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-8">
        <p className="mx-auto w-fit rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
          — {communityPage.alumniEyebrow} —
        </p>
        <h2 className="mx-auto mt-4 max-w-2xl text-center text-3xl font-bold leading-tight text-navy sm:text-4xl">
          {communityPage.alumniTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center leading-7 text-muted">{communityPage.alumniBody}</p>
        <AlumniPortraits />
      </section>

      <NewsletterBand />
    </div>
  );
}
