import Image from "next/image";
import { companies } from "@/lib/content";

export function CompanyBand({ className = "mt-16 mb-14" }: { className?: string }) {
  return (
    <section className={`max-w-full overflow-x-clip bg-cream ${className}`} aria-label="Hiring partners">
      <p className="text-center text-sm font-bold text-muted">Our graduates work at leading tech companies in Africa</p>
      <div className="relative mt-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-full h-9 bg-orange [clip-path:polygon(0_0,0_100%,40%_71%)]"
        />
        <div className="overflow-hidden bg-white py-6">
          <div className="marquee-track flex w-max items-center">
            {[0, 1].map((half) => (
              <div key={half} className="flex shrink-0 items-center">
                {Array.from({ length: 4 }, (_, repeat) => (
                  <div key={repeat} className="flex shrink-0 items-center gap-12 pr-12 md:gap-20 md:pr-20 lg:gap-32 lg:pr-32">
                    {companies.map((company) =>
                      company.src ? (
                        <Image
                          key={`${company.name}-${half}-${repeat}`}
                          src={company.src}
                          alt=""
                          width={company.width}
                          height={company.height}
                          className={`${company.className ?? "h-12"} w-auto object-contain`}
                        />
                      ) : (
                        <span
                          key={`${company.name}-${half}-${repeat}`}
                          className="flex h-16 items-center text-3xl font-bold tracking-tight text-navy"
                        >
                          {company.name}
                        </span>
                      ),
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-full h-12 bg-orange [clip-path:polygon(100%_0,100%_100%,44%_28%)]"
        />
      </div>
    </section>
  );
}
