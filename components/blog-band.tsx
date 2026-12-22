import Image from "next/image";
import Link from "next/link";
import { socials } from "@/components/footer";
import { blogCards } from "@/lib/content";

export function BlogBand() {
  return (
    <section className="bg-white py-16">
      <div className="px-4 sm:px-8 lg:px-30">
        <p className="w-fit rounded-full border border-line bg-white px-3 py-1 text-xs font-semibold text-ink">
          — BLOGS —
        </p>
        <h2 className="mt-4 max-w-3xl text-3xl font-bold leading-tight text-ink sm:text-4xl">
          Catch More Memories On Our Socials
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-ink">
          The moments you see here are part of a bigger journey. Discover the programmes, people, and opportunities behind
          the experiences.
        </p>
      </div>
      <div className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] sm:scroll-px-8 sm:px-8 lg:scroll-px-30 lg:px-30">
        {blogCards.map((card) => {
          const icon = socials.find((s) => s.name === card.social);
          return (
            <article
              key={card.title}
              className="flex w-[85vw] max-w-[26rem] shrink-0 snap-start flex-col rounded-[1.6rem] bg-card-navy p-6 text-white"
            >
              <Image
                src={card.image}
                alt={card.imageAlt}
                width={800}
                height={300}
                className={`aspect-[13/5] w-full rounded-2xl object-cover ${card.imagePosition}`}
              />
              <h3 className="mt-5 text-2xl font-semibold">{card.title}</h3>
              <p className="mt-3 leading-7 text-white/80">{card.body}</p>
              <Link
                href={card.href}
                className="mt-auto flex items-center justify-between pt-10 text-sm font-bold tracking-wider hover:text-orange"
              >
                <span className="flex items-center gap-2">
                  {card.action}
                  {icon && (
                    <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
                      <path d={icon.path} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                  <path d="M9 4H5.5A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16h9a1.5 1.5 0 0 0 1.5-1.5V11M11 4h5v5M16 4l-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
