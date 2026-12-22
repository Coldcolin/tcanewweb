"use client";

import { useState } from "react";
import { faqs, type ProgramFaq } from "@/lib/content";

export function FaqList({ items = faqs }: { items?: readonly ProgramFaq[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="mt-10 grid gap-4">
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.question} className="rounded-2xl bg-white px-6 py-5 shadow-[0_8px_24px_rgba(62,75,91,0.06)] border border-gray-200">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 text-left text-base font-normal text-navy"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : index)}
            >
              {item.question}
              <span className="text-muted" aria-hidden>
                <svg viewBox="0 0 20 20" className={`h-4 w-4 transition-transform motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`}>
                  <path d="M5 7.5 10 12.5 15 7.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </span>
            </button>
            {expanded ? <p className="pt-3 text-sm leading-6 text-muted">{item.answer}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
