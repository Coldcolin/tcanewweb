"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { physicalTrack, virtualTrack } from "@/lib/content";
import { PillLink } from "@/components/ui";

export function LearningToggle({ showApply = true }: { showApply?: boolean }) {
  const [mode, setMode] = useState<"physical" | "virtual">("physical");
  const reduce = useReducedMotion();
  const items = mode === "physical" ? physicalTrack : virtualTrack;

  return (
    <div>
      <div className="inline-flex max-w-full flex-wrap rounded-full border border-line bg-white p-1" role="tablist" aria-label="Learning format">
        {(["physical", "virtual"] as const).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={mode === key}
            className={`rounded-full px-3 py-2 text-sm font-semibold sm:px-4 ${mode === key ? "bg-black text-white" : "text-ink"}`}
            onClick={() => setMode(key)}
          >
            {key === "physical" ? "Physical Classes" : "Virtual Learning"}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.ul
          key={mode}
          className="mt-6 grid gap-4"
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          {items.map((item) => (
            <li key={item} className="flex items-center gap-3 text-base font-medium leading-6 text-navy">
              <svg className="size-5 shrink-0 text-orange" viewBox="0 0 24 24" fill="none" aria-hidden>
                <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
                <path d="M8.5 12.25 10.9 14.65 15.5 9.6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {item}
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
      {showApply ? (
        <div className="mt-6">
          <PillLink href="/apply">Apply Now</PillLink>
        </div>
      ) : null}
    </div>
  );
}
