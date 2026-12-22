import Link from "next/link";
import { footerColumns, footerLegal } from "@/lib/content";
import { Logo } from "@/components/logo";

export const socials = [
  {
    name: "X",
    path: "M5 5.5 15.5 16.5M15.5 5.5 5 16.5",
  },
  {
    name: "Instagram",
    path: "M7 4.5h6.5a2.5 2.5 0 0 1 2.5 2.5v6.5a2.5 2.5 0 0 1-2.5 2.5H7a2.5 2.5 0 0 1-2.5-2.5V7A2.5 2.5 0 0 1 7 4.5zM10.25 8.2a2.05 2.05 0 1 0 0 4.1 2.05 2.05 0 0 0 0-4.1zM14.2 6.7h.01",
  },
  {
    name: "LinkedIn",
    path: "M5.2 8.2V15M5.2 5.4h.01M8.2 15V8.2h2.2v1c.4-.7 1.2-1.2 2.3-1.2 1.8 0 2.6 1.1 2.6 2.8V15h-2.2v-3.4c0-.8-.3-1.4-1.1-1.4-.8 0-1.3.6-1.3 1.4V15H8.2z",
  },
  {
    name: "YouTube",
    path: "M4.5 7.2c0-.9.7-1.6 1.6-1.7 1.5-.2 3-.3 4.4-.3s2.9.1 4.4.3c.9.1 1.6.8 1.6 1.7v5.6c0 .9-.7 1.6-1.6 1.7-1.5.2-3 .3-4.4.3s-2.9-.1-4.4-.3c-.9-.1-1.6-.8-1.6-1.7V7.2zM9 8.2v4.1l3.6-2.05L9 8.2z",
  },
  {
    name: "TikTok",
    path: "M10.2 16.4a2.5 2.5 0 1 1-1.8-2.4V4.6h1.7c.2 1.7 1.4 2.9 3.2 3.2v1.7c-.7-.1-1.4-.4-1.9-.8v7.7",
  },
];

function FooterLinks({ title, links }: { title: string; links: { label: string; href?: string }[] }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">{title}</p>
      <ul className="mt-4 grid gap-2.5 text-sm text-navy">
        {links.map((link) => (
          <li key={link.label}>
            {link.href ? (
              <Link href={link.href} className="hover:text-orange">
                {link.label}
              </Link>
            ) : (
              <span>{link.label}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-cream text-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[minmax(16rem,1.35fr)_repeat(4,minmax(0,1fr))]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6 text-navy">
            Training the next generation of Africa&apos;s technology leaders — one cohort at a time.
          </p>
          <ul className="mt-5 flex gap-2" aria-label="Social">
            {socials.map((item) => (
              <li key={item.name}>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-cream-deep text-navy" aria-hidden>
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <path d={item.path} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="sr-only">{item.name}</span>
              </li>
            ))}
          </ul>
        </div>
        {footerColumns.map((column) => (
          <FooterLinks key={column.title} title={column.title} links={column.links} />
        ))}
        <div className="md:col-start-2">
          <FooterLinks title={footerLegal.title} links={footerLegal.links} />
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5 text-xs text-muted">
          <p>© 2026 The Curve Africa. All rights reserved.</p>
          <p>Lagos · Nigeria</p>
        </div>
      </div>
      
    </footer>
  );
}
