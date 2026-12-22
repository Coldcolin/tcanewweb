import Image from "next/image";
import { hiringPartners } from "@/lib/content";

export function HiringPartners() {
  return (
    <section className="bg-white px-4 py-16 sm:px-8 lg:px-30">
      <p className="mx-auto w-fit rounded-full border border-line bg-white px-3 py-1 text-center text-xs font-medium text-muted">
        — Hiring Partners —
      </p>
      <h2 className="mt-4 text-center text-4xl font-bold text-navy">Building With The Best</h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-7 text-muted">
        We partner with forward-thinking organisations, industry leaders, and communities to create meaningful opportunities for Africa&apos;s next generation of tech talent.
      </p>
      <ul className="mx-auto mt-10 flex flex-wrap justify-center gap-4">
        {hiringPartners.map((partner) => (
          <li
            key={partner.name}
            className="flex h-24 w-[calc(50%-0.5rem)] items-center justify-center rounded-2xl bg-slate/10 px-6 sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)]"
          >
            {partner.src ? (
              <Image
                src={partner.src}
                alt={partner.name}
                width={partner.width}
                height={partner.height}
                className="h-12 w-auto max-w-full object-contain"
              />
            ) : (
              <span className="text-lg font-bold text-navy">{partner.name}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
