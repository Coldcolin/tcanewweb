import Image from "next/image";
import { homeImpact } from "@/lib/content";

export function CommunityImpact() {
  return (
    <section className="mx-auto grid items-center gap-10 bg-white px-4 py-20 sm:px-8 lg:min-h-[80vh] lg:grid-cols-2 lg:gap-20 lg:px-30">
      <div className="mb-20">
        <p className="w-fit rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
          {homeImpact.eyebrow}
        </p>
        <h2 className="mt-4 text-4xl font-bold leading-tight text-navy">{homeImpact.title}</h2>
        <p className="mt-4 leading-7 text-muted">{homeImpact.body}</p>
        <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {homeImpact.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col justify-center gap-4 rounded-2xl border border-line bg-cream px-4 py-5">
              <dt className="text-2xl font-bold text-navy">{stat.value}</dt>
              <dd className="mt-1 text-base text-muted">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="relative">
        <span aria-hidden className="pointer-events-none absolute -top-3 -left-1 z-0 size-40 rounded-2xl bg-orange-deep" />
        <div className="relative z-10 grid gap-5">
          <Image
            src={homeImpact.photos[0].src}
            alt={homeImpact.photos[0].alt}
            width={homeImpact.photos[0].width}
            height={homeImpact.photos[0].height}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="aspect-[4/3] w-full rounded-[5rem] object-cover object-center"
          />
          <div className="grid grid-cols-2 gap-5">
            {homeImpact.photos.slice(1).map((photo, index, photos) => {
              const image = (
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="relative z-10 aspect-[6/5] w-full rounded-[1.5rem] object-cover"
                />
              );
              if (index !== photos.length - 1) {
                return <div key={photo.src}>{image}</div>;
              }
              return (
                <div key={photo.src} className="relative">
                  <span aria-hidden className="pointer-events-none absolute -right-3 -bottom-3 z-0 size-40 rounded-2xl bg-orange-deep" />
                  {image}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
