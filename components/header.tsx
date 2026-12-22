"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { nav } from "@/lib/content";
import { Logo } from "@/components/logo";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-line bg-white">
      <div className="flex w-full items-center gap-3 px-4 py-3 sm:px-10 lg:gap-4 lg:px-12">
        <div className="shrink-0">
          <Logo />
        </div>
        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-3 lg:flex xl:gap-6" aria-label="Primary">
          {nav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="text-sm font-semibold text-ink"
              >
                <span className="relative inline-block py-1">
                  {item.label}
                  {active ? (
                    <span aria-hidden className="absolute -bottom-0.5 left-1/2 h-0.5 w-[90%] -translate-x-1/2 rounded-full bg-orange" />
                  ) : null}
                </span>
              </Link>
            );
          })}
        </nav>
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <Link
            href="/apply"
            className="inline-flex h-8 items-center rounded-full border border-transparent bg-orange px-4 text-sm font-semibold text-white hover:bg-orange-deep xl:px-7 shadow-[1px_1px_1px_rgba(0,0,0,0.7)] "
          >
            Apply Now
          </Link>
          <Link
            href="/waitlist"
            className="inline-flex h-8 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-ink hover:bg-cream xl:px-7 shadow-[1px_1px_1px_rgba(0,0,0,0.7)] "
          >
            Join waitlist
          </Link>
        </div>
        <button
          type="button"
          className="ml-auto inline-flex h-10 items-center rounded-full border border-line px-4 text-sm font-semibold text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            className="overflow-hidden border-t border-line bg-white px-4 py-4 sm:px-6 lg:hidden"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
          >
            <ul className="grid gap-1">
              {nav.map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`block rounded-2xl px-3 py-3 text-base font-medium text-ink hover:bg-cream ${active ? "bg-cream" : ""}`}
                      onClick={() => setOpen(false)}
                    >
                      <span className="relative inline-block">
                        {item.label}
                        {active ? (
                          <span aria-hidden className="absolute -bottom-1 left-0 h-0.5 w-6 rounded-full bg-orange" />
                        ) : null}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 grid gap-2">
              <Link href="/apply" className="inline-flex h-12 items-center justify-center rounded-full border border-transparent bg-orange px-4 text-center font-semibold text-white" onClick={() => setOpen(false)}>
                Apply Now
              </Link>
              <Link href="/waitlist" className="inline-flex h-12 items-center justify-center rounded-full border border-line bg-white px-4 text-center font-semibold text-ink" onClick={() => setOpen(false)}>
                Join waitlist
              </Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
