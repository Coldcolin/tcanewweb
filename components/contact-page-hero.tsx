import Image from "next/image";
import { contactPage } from "@/lib/content";
import { ContactForm } from "@/components/contact-form";

const iconWrap = "flex size-10 shrink-0 items-center justify-center rounded-full bg-cream-deep text-navy";

export function ContactPageHero() {
  return (
    <section className="relative isolate">
      <div className="relative min-h-[22rem] overflow-hidden sm:min-h-[28rem] lg:min-h-[32rem]">
        <Image
          src={contactPage.heroImage}
          alt={contactPage.heroAlt}
          fill
          preload
          sizes="100vw"
          className="object-cover object-[center_42%]"
        />
        <div className="absolute inset-0 bg-ink/55" />
        <div className="relative mx-auto flex min-h-[22rem] max-w-6xl items-start px-4 pb-40 pt-16 sm:min-h-[28rem] sm:px-8 sm:pt-20 lg:min-h-[32rem] lg:px-8 lg:pt-24">
          <h1 className="max-w-xl text-[2.15rem] font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
            {contactPage.heroLead}
            <span className="mt-1 block">
              {contactPage.heroRest}
              <span className="text-orange">{contactPage.heroAccent}</span>
            </span>
          </h1>
        </div>
        <svg
          aria-hidden
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-20 w-full text-cream sm:h-28 lg:h-36"
        >
          <path
            fill="currentColor"
            d="M0 160V108C240 108 450 18 720 18C990 18 1200 108 1440 108V160H0Z"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto -mt-32 max-w-6xl px-4 sm:-mt-44 sm:px-8 lg:-mt-52">
        <div className="grid items-start gap-10 rounded-[2rem] bg-white px-6 py-8 shadow-[0_24px_60px_color-mix(in_srgb,var(--color-ink)_12%,transparent)] sm:px-10 sm:py-12 lg:grid-cols-2 lg:gap-16 lg:px-14 lg:py-14">
          <div>
            <p className="w-fit rounded-full border border-orange px-3 py-1 text-xs font-semibold text-orange">
              — {contactPage.eyebrow} —
            </p>
            <h2 className="mt-4 text-[1.85rem] font-bold leading-tight tracking-tight text-navy sm:text-[2.15rem]">{contactPage.title}</h2>
            <p className="mt-4 max-w-md leading-7 text-muted">{contactPage.body}</p>
            <ul className="mt-8 grid gap-5 text-sm text-navy">
              <li className="flex items-start gap-3">
                <span className={iconWrap}>
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                    <path d="M10 17.2s5-4.4 5-8.1a5 5 0 1 0-10 0c0 3.7 5 8.1 5 8.1z" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="10" cy="9" r="1.6" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs font-medium text-muted">Location</p>
                  <p className="mt-0.5 leading-6">{contactPage.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className={iconWrap}>
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                    <rect x="3" y="4.5" width="14" height="11" rx="1.6" />
                    <path d="m3.5 5.5 6.5 5 6.5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <div>
                  <p className="text-xs font-medium text-muted">Email</p>
                  <a href={`mailto:${contactPage.email}`} className="mt-0.5 inline-block hover:text-orange">
                    {contactPage.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className={iconWrap}>
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                    <path
                      d="M10 3.4a6.4 6.4 0 0 0-5.5 9.7L3.6 16.4l3.5-.9A6.4 6.4 0 1 0 10 3.4z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8.1 7.6c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .4-.1.6l-.4.4c-.1.1-.1.3 0 .4.4.7 1.1 1.3 1.8 1.7.2.1.3.1.4 0l.5-.5c.2-.2.4-.2.6-.1l1.3.6c.3.1.4.3.4.5v.5c0 .3-.1.5-.4.7-.4.3-1 .4-1.5.3-1.8-.4-3.4-1.6-4.5-3.2-.6-.9-.9-1.8-.8-2.5.1-.4.3-.7.4-.8z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <p className="text-xs font-medium text-muted">WhatsApp</p>
                  <a href={contactPage.whatsappHref} className="mt-0.5 inline-block hover:text-orange" target="_blank" rel="noreferrer">
                    {contactPage.whatsapp}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className={iconWrap}>
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                    <path
                      d="M6.2 3.8h2.1l1.1 2.6-1.4 1a8.4 8.4 0 0 0 4.6 4.6l1-1.4 2.6 1.1v2.1a1.4 1.4 0 0 1-1.5 1.4A12.2 12.2 0 0 1 4.8 5.3a1.4 1.4 0 0 1 1.4-1.5z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <p className="text-xs font-medium text-muted">Phone</p>
                  <a href={contactPage.phoneHref} className="mt-0.5 inline-block hover:text-orange">
                    {contactPage.phone}
                  </a>
                </div>
              </li>
            </ul>
          </div>
          <ContactForm variant="page" />
        </div>
      </div>
    </section>
  );
}
