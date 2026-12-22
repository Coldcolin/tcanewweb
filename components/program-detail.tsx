import Image from "next/image";
import Link from "next/link";
import type { Program, ProgramDetail } from "@/lib/content";
import { programContact } from "@/lib/content";
import { ContactBand } from "@/components/contact-band";
import { FaqSection } from "@/components/faq-section";
import { NewsletterBand } from "@/components/newsletter-band";

const solidButton =
  "inline-flex h-12 items-center justify-center rounded-full bg-orange px-8 text-sm font-semibold text-white shadow-[4px_6px_0_var(--color-slate)] hover:bg-orange-deep";
const outlineButton =
  "inline-flex h-12 items-center justify-center rounded-full border border-line bg-white px-8 text-sm font-semibold text-navy shadow-[4px_6px_0_var(--color-slate)] hover:border-orange";

function WaveDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div className={`relative h-10 overflow-hidden bg-cream sm:h-14 ${flip ? "rotate-180" : ""}`} aria-hidden>
      <svg viewBox="0 0 1440 80" className="absolute inset-0 h-full w-full text-orange" preserveAspectRatio="none">
        <path
          fill="currentColor"
          d="M0 48c180-36 360-36 540 0s360 36 540 0 270-36 360-18V80H0Z"
        />
      </svg>
      <svg viewBox="0 0 1440 80" className="absolute inset-x-0 bottom-0 h-3/5 w-full text-cream-deep" preserveAspectRatio="none">
        <path fill="currentColor" d="M0 40c220 28 420 28 640 0s420-28 800 8V80H0Z" />
      </svg>
    </div>
  );
}

function ToolMark() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5 text-orange" aria-hidden>
      <rect x="2" y="2" width="12" height="12" rx="2.5" fill="currentColor" />
      <path d="M5 8h6M8 5v6" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function ProgramDetailView({ program, detail }: { program: Program; detail: ProgramDetail }) {
  const accentAt = detail.headline.lastIndexOf(detail.accent);
  const before = accentAt >= 0 ? detail.headline.slice(0, accentAt) : detail.headline;
  const accent = accentAt >= 0 ? detail.accent : "";
  const after = accentAt >= 0 ? detail.headline.slice(accentAt + detail.accent.length) : "";

  return (
    <div>
      <section className="bg-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-16 lg:py-14">
          <div>
            <p className="text-sm text-muted">
              <Link href="/programs" className="hover:text-orange">
                ← Programs
              </Link>
              <span aria-hidden> / </span>
              <span className="text-navy">{program.title}</span>
            </p>
            <p className="mt-6 w-fit rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
              — {program.title} —
            </p>
            <h1 className="mt-5 max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-navy sm:text-5xl">
              {before}
              <span className="relative inline-block pb-2 text-orange">
                {accent}
                <svg viewBox="0 0 220 12" className="absolute bottom-0 left-0 h-2.5 w-full" aria-hidden>
                  <path
                    d="M3 8c42-6 96-6 148-1 24 2 46 1 66-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              {after}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted">{detail.body}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={`/apply?program=${program.slug}`} className={`${solidButton} w-full sm:w-auto sm:min-w-52`}>
                Apply Now
              </Link>
              <a href="#curriculum" className={`${outlineButton} w-full sm:w-auto sm:min-w-52`}>
                Download Curriculum
              </a>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4">
              {[
                [program.duration, "DURATION"],
                [detail.mode, "MODE"],
                [detail.level, "ENTRY LEVEL"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dd className="text-sm font-bold text-navy">{value}</dd>
                  <dt className="mt-1 text-[11px] font-semibold tracking-wide text-muted">{label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <Image
              src={detail.heroImage}
              alt={detail.heroAlt}
              width={1160}
              height={1020}
              className="h-auto w-full"
              sizes="(max-width: 1024px) 90vw, 520px"
              preload
            />
          </div>
        </div>
        <WaveDivider />
      </section>

      <section className="bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-16">
          <p className="text-sm font-semibold text-navy sm:text-base">Built around the tools and skills teams use</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {detail.tools.map((tool) => (
              <li key={tool} className="flex items-center gap-2 text-sm font-medium text-navy">
                <ToolMark />
                {tool}
              </li>
            ))}
          </ul>
        </div>
        <WaveDivider flip />
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-16 sm:px-8 lg:grid-cols-2 lg:px-16">
          <h2 className="max-w-md text-3xl font-bold leading-tight text-navy sm:text-4xl">{detail.outcomesHeading}</h2>
          <div>
            <p className="max-w-xl text-base leading-7 text-muted">{detail.outcomesBody}</p>
            <ul className="mt-8 grid gap-4">
              {detail.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-navy">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-cream-deep text-orange" aria-hidden>
                    <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M2 6.2 4.6 8.8 10 3.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 lg:px-16">
          <h2 className="max-w-md text-3xl font-bold leading-tight text-navy sm:text-4xl">Your portfolio starts on day one.</h2>
          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <figure className="relative aspect-[4/3] min-h-72 w-full min-w-0 overflow-hidden rounded-[2rem] bg-navy lg:aspect-auto lg:h-full lg:min-h-0">
              <Image
                src={detail.image}
                alt={detail.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 640px"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent px-6 pb-6 pt-16 text-white">
                <p className="w-fit rounded-full bg-orange px-3 py-1 text-[11px] font-semibold tracking-wide">CAPSTONE</p>
                <p className="mt-2 text-xl font-bold">{detail.capstone}</p>
                <p className="mt-1 text-sm text-white/80">{detail.capstoneMeta}</p>
              </figcaption>
            </figure>
            <div className="grid min-w-0 gap-5">
              <blockquote className="rounded-[2rem] bg-orange p-7 text-white">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-4xl leading-none text-white/70" aria-hidden>
                    ”
                  </span>
                  <p className="text-sm tracking-widest" aria-label="5 stars">
                    ★★★★★
                  </p>
                </div>
                <p className="mt-4 text-lg font-semibold leading-7">“{detail.quote.text}”</p>
                <footer className="mt-6 flex items-center gap-3">
                  {detail.quote.image ? (
                    <Image
                      src={detail.quote.image}
                      alt=""
                      width={40}
                      height={40}
                      className="size-10 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex size-10 items-center justify-center rounded-full bg-white/20 text-sm font-bold">
                      {detail.quote.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")}
                    </span>
                  )}
                  <div>
                    <p className="font-bold">{detail.quote.name}</p>
                    <p className="text-sm text-white/80">{detail.quote.role}</p>
                  </div>
                </footer>
              </blockquote>
              <div className="flex items-center justify-between gap-4 rounded-[2rem] bg-cream-deep px-6 py-6">
                <div>
                  <p className="text-4xl font-bold text-navy">98%</p>
                  <p className="mt-1 max-w-[14rem] text-sm leading-5 text-muted">
                    of committed graduates complete a portfolio-ready capstone projects.
                  </p>
                </div>
                <Link
                  href="/gallery"
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-navy shadow-[0_8px_24px_rgba(20,32,51,0.08)]"
                >
                  See more
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="curriculum" className="scroll-mt-24 bg-white">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-16">
          <div>
            <h2 className="text-3xl font-bold leading-tight text-navy sm:text-4xl">{detail.curriculumHeading}</h2>
            <p className="mt-4 max-w-md leading-7 text-muted">{detail.curriculumBody}</p>
            <p className="mt-8 flex items-end gap-3">
              <span className="text-5xl font-bold text-orange">24</span>
              <span className="pb-1 text-sm font-semibold leading-5 text-navy">
                weeks of
                <br />
                guided learning
              </span>
            </p>
          </div>
          <ol className="grid">
            {detail.curriculum.map((step) => (
              <li key={step.n} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-line py-5">
                <span className="text-sm font-bold text-orange">{step.n}</span>
                <span className="font-semibold text-navy">{step.title}</span>
                <span className="text-sm text-muted">{step.weeks}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqSection items={detail.faqs} eyebrow="Events Spotlight" />
      <ContactBand
        address={programContact.address}
        phone={programContact.phone}
        phoneHref={programContact.phoneHref}
        whatsapp={programContact.whatsapp}
        whatsappHref={programContact.whatsappHref}
      />
      <NewsletterBand />
    </div>
  );
}
