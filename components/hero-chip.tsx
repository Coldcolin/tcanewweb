import { heroChips } from "@/lib/content";

export function Mark({ name }: { name: string }) {
  const svg = { viewBox: "0 0 24 24", className: "size-5", fill: "none", "aria-hidden": true as const };
  if (name === "people") {
    return (
      <svg {...svg} stroke="currentColor" strokeWidth="1.7">
        <circle cx="9" cy="8" r="2.4" />
        <path d="M4.5 18.5v-.8a3.4 3.4 0 0 1 3.4-3.4h2.2a3.4 3.4 0 0 1 3.4 3.4v.8" strokeLinecap="round" />
        <circle cx="16.2" cy="8.4" r="2" />
        <path d="M16 14.4a3.2 3.2 0 0 1 3.2 2.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "book") {
    return (
      <svg {...svg} stroke="currentColor" strokeWidth="1.7">
        <path d="M5 6.5h6.2A2.8 2.8 0 0 1 14 9.3V18H7.2A2.2 2.2 0 0 0 5 20.2V6.5z" strokeLinejoin="round" />
        <path d="M19 6.5h-6.2A2.8 2.8 0 0 0 10 9.3V18h6.8A2.2 2.2 0 0 1 19 20.2V6.5z" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "sprout") {
    return (
      <svg {...svg} stroke="currentColor" strokeWidth="1.7">
        <path d="M12 20V11" strokeLinecap="round" />
        <path d="M12 13c0-3.2 2.2-5.4 6-6-1 4.2-3 6-6 6z" strokeLinejoin="round" />
        <path d="M12 15c0-2.4-1.8-4.2-5-4.8.8 3.2 2.4 4.8 5 4.8z" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "star") {
    return (
      <svg {...svg} stroke="currentColor" strokeWidth="1.7">
        <path d="m12 4 1.6 4.2 4.5.4-3.4 2.9 1.1 4.4L12 13.6 8.2 15.9l1.1-4.4L5.9 8.6l4.5-.4L12 4z" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg {...svg} stroke="currentColor" strokeWidth="1.7">
      <path d="M13 3 6.5 13H12l-1 8 6.5-10H12l1-8z" strokeLinejoin="round" />
    </svg>
  );
}

export function HeroChip({ chip }: { chip: (typeof heroChips)[number] }) {
  return (
    <span className="flex min-w-0 items-center gap-2 rounded-2xl bg-white px-3 py-2 text-left shadow-sm">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sage/50 text-navy">
        <Mark name={chip.mark} />
      </span>
      <span className="min-w-0">
        <strong className="block text-sm text-ink">{chip.title}</strong>
        <span className="block text-xs text-muted">{chip.body}</span>
      </span>
    </span>
  );
}
