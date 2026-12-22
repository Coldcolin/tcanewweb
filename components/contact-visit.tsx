import { contactPage } from "@/lib/content";

const cardIcon =
  "flex size-11 shrink-0 items-center justify-center rounded-full bg-orange/15 text-orange";
const cardLink =
  "mt-4 inline-flex items-center gap-1 text-sm font-semibold text-orange underline underline-offset-2 hover:text-orange-deep";

export function ContactVisit() {
  return (
    <section className="bg-white px-4 pb-16 pt-16 sm:px-8 sm:pt-20">
      <div className="mx-auto max-w-6xl">
        <p className="mx-auto w-fit rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
          — {contactPage.visitEyebrow} —
        </p>
        <h2 className="mt-4 text-center text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
          {contactPage.visitTitle}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-[15px] leading-7 text-muted">{contactPage.visitBody}</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <article className="rounded-[1.35rem] bg-cream px-6 py-6 shadow-[0_10px_30px_color-mix(in_srgb,var(--color-ink)_6%,transparent)] sm:px-8 sm:py-7">
            <div className="flex items-start gap-4">
              <span className={cardIcon}>
                <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                  <path d="M10 17.2s5-4.4 5-8.1a5 5 0 1 0-10 0c0 3.7 5 8.1 5 8.1z" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="10" cy="9" r="1.6" />
                </svg>
              </span>
              <div>
                <p className="text-sm font-medium text-muted">Location</p>
                <p className="mt-1 text-sm leading-6 text-navy">
                  {contactPage.visitAddressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
                <a href={contactPage.directionsHref} target="_blank" rel="noreferrer" className={cardLink}>
                  {contactPage.directionsLabel}
                  <span aria-hidden>→</span>
                </a>
              </div>
            </div>
          </article>
          <article className="rounded-[1.35rem] bg-cream px-6 py-6 shadow-[0_10px_30px_color-mix(in_srgb,var(--color-ink)_6%,transparent)] sm:px-8 sm:py-7">
            <div className="flex items-start gap-4">
              <span className={cardIcon}>
                <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                  <circle cx="10" cy="10" r="6.4" />
                  <path d="M10 6.6V10l2.4 1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div>
                <p className="text-sm font-medium text-muted">Opening Hours</p>
                <div className="mt-1 flex items-start gap-3 text-sm leading-6 text-navy">
                  <div>
                    {contactPage.hoursDayLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                  <span className="text-muted">|</span>
                  <p className="whitespace-nowrap">{contactPage.hoursTime}</p>
                </div>
                <a href={contactPage.phoneHref} className={cardLink}>
                  {contactPage.callLabel}
                  <span aria-hidden>→</span>
                </a>
              </div>
            </div>
          </article>
        </div>
        <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-line">
          <iframe
            title={contactPage.mapTitle}
            src={contactPage.mapEmbed}
            className="h-72 w-full sm:h-96"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
