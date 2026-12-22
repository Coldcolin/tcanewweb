import { contactDetails } from "@/lib/content";
import { ContactForm } from "@/components/contact-form";

export function ContactBand({
  address = contactDetails.address,
  phone = contactDetails.phone,
  phoneHref = "tel:+2349000000000",
  whatsapp,
  whatsappHref,
}: {
  address?: readonly string[];
  phone?: string;
  phoneHref?: string;
  whatsapp?: string;
  whatsappHref?: string;
}) {
  return (
    <section className="mx-auto grid items-start gap-12 bg-white px-4 py-10 pb-20 sm:px-8 lg:grid-cols-2 lg:px-30">
      <div>
        <p className="w-fit rounded-full border border-orange px-3 py-1 text-xs font-semibold text-orange">
          — Contact Us —
        </p>
        <h2 className="mt-4 text-4xl font-bold leading-tight text-navy">Ready to start your journey?</h2>
        <p className="mt-4 max-w-md leading-7 text-muted">
          Whether you&apos;re applying, have questions, or want to partner with us — we&apos;d love to hear from you.
        </p>
        <ul className="mt-8 grid gap-5 text-sm text-navy">
          <li className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cream-deep text-navy">
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                <path d="M10 17.2s5-4.4 5-8.1a5 5 0 1 0-10 0c0 3.7 5 8.1 5 8.1z" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="10" cy="9" r="1.6" />
              </svg>
            </span>
            <div>
              <p className="text-xs font-medium text-muted">Location</p>
              {address.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cream-deep text-navy">
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                <rect x="3" y="4.5" width="14" height="11" rx="1.6" />
                <path d="m3.5 5.5 6.5 5 6.5-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div>
              <p className="text-xs font-medium text-muted">Email</p>
              <a href={`mailto:${contactDetails.email}`} className="hover:text-orange">
                {contactDetails.email}
              </a>
            </div>
          </li>
          {whatsapp && whatsappHref ? (
            <li className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cream-deep text-navy">
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                  <path
                    d="M4.2 15.4 5 12.6A6.2 6.2 0 1 1 7.5 15l-3.3.4z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <p className="text-xs font-medium text-muted">WhatsApp</p>
                <a href={whatsappHref} className="hover:text-orange">
                  {whatsapp}
                </a>
              </div>
            </li>
          ) : null}
          <li className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cream-deep text-navy">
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
              <a href={phoneHref} className="hover:text-orange">
                {phone}
              </a>
            </div>
          </li>
        </ul>
      </div>
      <ContactForm variant="journey" />
    </section>
  );
}
