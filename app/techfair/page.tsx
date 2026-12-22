import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CompanyBand } from "@/components/company-band";
import { NewsletterBand } from "@/components/newsletter-band";
import { TechFairGallery } from "@/components/techfair-gallery";
import { TechFairHeroCollage } from "@/components/techfair-hero-collage";
import { techFairPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "Tech Fair",
  description: "The Ultimate Gathering for Tech Innovators. TCA Tech Fair 2026.",
};

const solid =
  "inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full bg-orange px-4 text-sm font-semibold text-white hover:bg-orange-deep sm:h-12 sm:min-w-44 sm:px-7 sm:text-[15px]";
const heroShadow = "shadow-[3px_4px_0_var(--color-slate)] sm:shadow-[4px_6px_0_var(--color-slate)]";
const heroSolid = `${solid} ${heroShadow} sm:min-w-52 sm:px-8`;
const heroOutline = `inline-flex h-11 items-center justify-center whitespace-nowrap rounded-full border border-slate bg-white px-4 text-sm font-semibold text-navy hover:bg-cream sm:h-12 sm:min-w-52 sm:px-8 sm:text-[15px] ${heroShadow}`;

const partners = [
  { name: "Kora", src: "/images/kora_logo.svg.png", width: 210, height: 90, className: "h-7 sm:h-8" },
  { name: "Divest", src: "/images/techfair/logo-divest.png", width: 653, height: 181, className: "h-7 sm:h-8" },
  { name: "Fincra", src: "/images/techfair/logo-fincra-ink.png", width: 380, height: 129, className: "h-8 sm:h-9" },
  { name: "Swappid", src: "/images/techfair/logo-swappid-ink.png", width: 472, height: 116, className: "h-6 sm:h-7" },
  { name: "iCakes & Treats", src: "/images/icakes.png", width: 228, height: 228, className: "h-16 sm:h-[4.5rem]" },
  { name: "Nexinventix", src: "/images/nextinvent.png", width: 284, height: 248, className: "h-14 sm:h-16" },
];

export default function TechFairPage() {
  return (
    <div>
      <section className="bg-cream px-4 pb-8 pt-12 sm:px-8 sm:pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-[1.65rem] font-bold leading-[1.08] tracking-tight text-navy min-[420px]:text-[2rem] sm:text-5xl">
            {techFairPage.titleLead}
            <span className="mt-1 block">
              {techFairPage.titleRest}
              <span className="text-orange">{techFairPage.accent}</span>
            </span>
          </h1>
        </div>
        <div className="mx-auto mt-6 max-w-5xl">
          <TechFairHeroCollage />
        </div>
        <div className="mx-auto max-w-3xl text-center">
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-7 text-navy">{techFairPage.intro}</p>
          <div className="mt-6 flex flex-nowrap items-center justify-center gap-3 sm:gap-4">
            <Link href="/apply" className={heroSolid}>
              Register Interest
            </Link>
            <Link href="/contact" className={heroOutline}>
              Become a Sponsor
            </Link>
          </div>
        </div>
      </section>

      <CompanyBand className="mt-8 mb-6" />

      <section className="bg-cream px-4 pb-4 pt-12 sm:px-8 sm:pt-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            <Image
              src="/images/techfair/speaker-panel.jpg"
              alt="Speakers on stage at The Curve Tech Fair, with Divest, Fincra, and Kora behind them"
              width={1800}
              height={1012}
              className="aspect-[4/3] w-full rounded-2xl object-cover object-[78%_center]"
            />
            <div>
              <p className="w-fit rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
                — {techFairPage.aboutEyebrow} —
              </p>
              <h2 className="mt-4 text-[1.85rem] font-bold leading-[1.05] tracking-tight text-ink sm:text-[2.35rem]">
                {techFairPage.aboutTitleLead}
                <span className="block">{techFairPage.aboutTitleRest}</span>
              </h2>
              <div className="mt-4 h-px bg-line" />
              <p className="mt-4 text-[15px] leading-7 text-navy">{techFairPage.aboutBody}</p>
              <div className="mt-4 h-px bg-line" />
              <Link href="/apply" className={`${heroSolid} mt-5`}>
                Register Interest
              </Link>
            </div>
          </div>

          <div className="mt-14 border-y border-line md:mt-16 md:grid md:grid-cols-[0.85fr_1.15fr]">
            <h2 className="py-8 text-[2rem] font-bold tracking-tight text-ink sm:text-4xl md:border-r md:border-line md:py-10 md:pr-10">
              {techFairPage.expectTitle}
            </h2>
            <div>
              <p className="pb-6 text-[15px] leading-7 text-navy md:px-10 md:pt-10 md:pb-8">{techFairPage.expect}</p>
              <div className="border-t border-line pt-6 pb-8 md:px-10 md:py-7">
                <Link href="/contact" className={heroOutline}>
                  Become a Sponsor
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <p className="w-fit rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
            — {techFairPage.highlightsEyebrow} —
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-[2.5rem]">{techFairPage.experienceTitle}</h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-7 text-navy">{techFairPage.experience}</p>
          <div className="mt-8 grid items-center gap-6 rounded-[2rem] bg-cream p-3 sm:p-4 lg:grid-cols-[1.45fr_0.7fr] lg:gap-8 lg:p-5">
            <a
              href={techFairPage.watchHref}
              target="_blank"
              rel="noreferrer"
              className="relative block overflow-hidden rounded-[1.35rem]"
              aria-label={techFairPage.watchLabel}
            >
              <Image
                src="/images/techfair/stage.jpg"
                alt="The Tech Fair team on stage under Shaping Africa's Digital Future"
                width={1600}
                height={900}
                className="h-auto w-full object-cover"
              />
              <span className="absolute inset-0 flex items-center justify-center" aria-hidden>
                <svg viewBox="0 0 80 80" className="h-16 w-16 drop-shadow-md sm:h-20 sm:w-20">
                  <path d="M26 16 L66 40 L26 64 Z" fill="white" />
                </svg>
              </span>
            </a>
            <div className="px-3 py-2 sm:px-5 lg:pr-6">
              <h3 className="text-2xl font-bold tracking-tight text-ink">{techFairPage.edition}</h3>
              <p className="mt-3 text-[15px] leading-7 text-navy">{techFairPage.editionBody}</p>
              <a
                href={techFairPage.watchHref}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[color-mix(in_srgb,var(--color-sky)_78%,var(--color-ink))]"
              >
                {techFairPage.watchLabel}
                <span aria-hidden>›</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-16 sm:px-8">
        <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-12">
          <div>
            <p className="w-fit rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
              — {techFairPage.partnersEyebrow} —
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-[2.15rem]">{techFairPage.partnersTitle}</h2>
          </div>
          <div>
            <p className="max-w-md text-[15px] leading-7 text-navy">{techFairPage.partnersBody}</p>
            <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {partners.map((partner) => (
                <li
                  key={partner.name}
                  className="flex aspect-square items-center justify-center rounded-2xl bg-[color-mix(in_srgb,var(--color-slate)_8%,white)] px-5"
                >
                  <Image
                    src={partner.src}
                    alt={partner.name}
                    width={partner.width}
                    height={partner.height}
                    className={`${partner.className} w-auto max-w-full object-contain`}
                  />
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-line px-5 py-4 hover:bg-cream"
            >
              <span>
                <span className="block text-[15px] font-medium text-ink">{techFairPage.sponsorPrompt}</span>
                <span className="mt-1 block text-sm font-medium text-orange">{techFairPage.sponsorCta}</span>
              </span>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line text-slate" aria-hidden>
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <TechFairGallery />
      <NewsletterBand />
    </div>
  );
}
