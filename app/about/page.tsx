import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { aboutStory, heroChips, principles, stats } from "@/lib/content";
import { CompanyBand } from "@/components/company-band";
import { HeroChip, Mark } from "@/components/hero-chip";
import { LearningToggle } from "@/components/learning-toggle";
import { TeamCarousel } from "@/components/team-carousel";
import { SparkUnderline, glassCard } from "@/components/ui";
import { FaqList } from "@/components/faq-list";
import { NewsletterForm } from "@/components/newsletter-form";

export const metadata: Metadata = {
  title: "About Us",
  description: "The people and purpose behind The Curve Africa.",
};

const impactPhotos = [
  {
    src: "/images/Image%20(Community%20event)%202.png",
    alt: "The Curve team in orange hoodies",
    width: 2364,
    height: 1540,
  },
  {
    src: "/images/Image%20(Students%20collaborating)%202.png",
    alt: "Students in red shirts standing together",
    width: 851,
    height: 708,
  },
  {
    src: "/images/Image%20(Alumni%20meetup)%202.png",
    alt: "An alumni group seated together",
    width: 851,
    height: 708,
  },
];

export default function AboutPage() {
  return (
    <div className="bg-cream">
      <section className="px-4 pt-14 pb-4 text-center sm:px-8 lg:px-30 bg-cream">
        <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-6xl">
          Building Africa&apos;s Next Generation of Tech <span className="text-orange">Talent</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          We equip ambitious Africans with the skills, experience, and community they need to thrive in the digital economy and shape the future of technology.
        </p>
        <div className="mt-8">
          <Link
            href="/programs"
            className="inline-flex h-12 items-center justify-center rounded-full border border-slate bg-white px-8 text-base font-semibold text-ink shadow-[4px_6px_0_var(--color-slate)] hover:bg-cream"
          >
            Explore Programs
          </Link>
        </div>
        <figure className="relative mx-auto mt-10 max-w-6xl overflow-hidden rounded-4xl">
          <Image
            src="/images/aboutnew.jpeg"
            alt="The Curve team in matching shirts seated and standing at a table"
            width={2560}
            height={1920}
            priority
            className="aspect-3/1 w-full object-cover object-[center_58%]"
          />
          <div className="absolute inset-x-4 bottom-4 hidden items-end justify-between gap-3 sm:flex">
            {heroChips.map((chip) => (
              <HeroChip key={chip.title} chip={chip} />
            ))}
          </div>
        </figure>
        <ul className="mx-auto mt-4 grid max-w-md gap-3 text-left sm:hidden">
          {heroChips.map((chip) => (
            <li key={chip.title}>
              <HeroChip chip={chip} />
            </li>
          ))}
        </ul>
      </section>

      <CompanyBand className="mt-10 mb-0" />

      <section className="mt-16 bg-navy px-4 py-16 text-white sm:px-8 lg:px-30">
        <div className="mx-auto grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <Image
            src="/images/Frame%201121.png"
            alt="A Curve cohort together"
            width={2577}
            height={1626}
            className="h-full max-h-[32rem] w-full rounded-[2rem] object-cover"
          />
          <div>
            <p className="w-fit rounded-full bg-white px-3 py-1 text-xs font-medium text-navy">— Our Story —</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">Where ambition meets opportunity.</h2>
            <div className="mt-4 space-y-4 text-sm leading-7 text-white/85 sm:text-base">
              {aboutStory.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid items-stretch gap-x-6 gap-y-10 px-4 py-20 sm:px-8 lg:grid-cols-2 lg:px-30">
        <figure className="relative h-full min-h-72 overflow-hidden rounded-4xl">
          <Image
            src="/images/Frame%201142%20(1).png"
            alt="A class listening to a lesson"
            fill
            sizes="(min-width: 1024px) 36rem, 100vw"
            className="object-cover"
          />
        </figure>
        <div className="flex h-full flex-col overflow-visible">
          <div className="mb-3 shrink-0 text-center">
            <h2 className="text-3xl font-bold text-ink">Our Mission</h2>
            <SparkUnderline />
          </div>
          <article className={glassCard}>
            <Image
              src="/images/Container%20(4).png"
              alt=""
              width={252}
              height={252}
              className="absolute top-0 left-16 z-10 h-16 w-16 -translate-x-1/2 -translate-y-1/2"
            />
            <p className="relative z-10 leading-7 text-muted">
              To train over 10,000 of Africa&apos;s next generation of tech talent through accessible, practical, and industry-relevant education, mentorship, and opportunities that equip people with the skills and confidence to build meaningful careers and create solutions that drive progress.
            </p>
          </article>
        </div>
        <div className="flex h-full flex-col overflow-visible">
          <div className="mb-3 shrink-0 text-center">
            <h2 className="text-3xl font-bold text-ink">Our Vision</h2>
            <SparkUnderline flip />
          </div>
          <article className={glassCard}>
            <Image
              src="/images/Container%20(5).png"
              alt=""
              width={252}
              height={252}
              className="absolute top-0 right-16 z-10 h-16 w-16 translate-x-1/2 -translate-y-1/2"
            />
            <p className="relative z-10 leading-7 text-muted">
              To build Africa&apos;s most empowered generation of technology professionals and innovators by creating an ecosystem where learning, mentorship, and opportunity come together to unlock human potential. We envision a future where African talent is not only equipped with world-class skills but is also confident, supported, and positioned to lead global innovation.
            </p>
          </article>
        </div>
        <figure className="relative h-full min-h-72 overflow-hidden rounded-4xl">
          <Image
            src="/images/StudentsStanding.png"
            alt="A cohort gathered outdoors"
            fill
            sizes="(min-width: 1024px) 36rem, 100vw"
            className="object-cover"
          />
        </figure>
      </section>

      <section className="bg-white px-4 py-16 sm:px-8 lg:px-30">
        <p className="mx-auto w-fit rounded-full border border-line bg-white px-3 py-1 text-center text-xs font-medium text-muted">
          — Core Values —
        </p>
        <h2 className="mt-4 text-center text-4xl font-bold text-navy">What We Stand For</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted">
          The principles that shape how we learn, build, collaborate, and create impact.
        </p>
        <ul className="mx-auto mt-10 grid gap-4 md:grid-cols-2">
          {principles.map((item) => (
            <li key={item.title} className="relative rounded-3xl border border-line bg-white p-6">
              <span className={`absolute top-5 right-6 text-4xl font-bold ${item.number}`} aria-hidden>
                {item.n}
              </span>
              <span className={`grid size-12 place-items-center rounded-2xl text-navy ${item.icon}`}>
                <Mark name={item.mark} />
              </span>
              <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-cream px-4 py-16 sm:px-8 lg:px-30">
        <div className="mx-auto grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Image
            src="/images/Frame%201142%20(2).png"
            alt="A facilitator teaching a class"
            width={1912}
            height={2003}
            className="h-full max-h-144 w-full rounded-4xl object-cover"
          />
          <div>
            <p className="w-fit rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
              — Learning Experience —
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-navy sm:text-4xl">
              Learning That Meets You Where You Are
            </h2>
            <p className="mt-4 leading-7 text-muted">
              Whether you&apos;re a university graduate or a secondary school graduate ready to go all-in, or a working professional carving out your future — we built a track for you.
            </p>
            <div className="mt-6">
              <LearningToggle showApply={false} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid items-center gap-10 bg-white px-4 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-30">
        <div>
          <p className="w-fit rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
            Community Impact
          </p>
          <h2 className="mt-4 text-4xl font-bold leading-tight text-navy">A movement, Not Just An Academy</h2>
          <p className="mt-4 leading-7 text-muted">
            Every graduate becomes part of something bigger — an alumni network of builders, mentors, and founders reshaping what tech looks like across Africa.
          </p>
          <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col justify-center gap-4 rounded-2xl border border-line bg-cream px-4 py-5">
                <dt className="text-2xl font-bold text-navy">{stat.value}</dt>
                <dd className="mt-1 text-base text-muted">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative">
          <div className="relative z-10 grid gap-5">
            <Image
              src={impactPhotos[0].src}
              alt={impactPhotos[0].alt}
              width={impactPhotos[0].width}
              height={impactPhotos[0].height}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="aspect-[4/3] w-full rounded-[2rem] object-cover object-center"
            />
            <div className="grid grid-cols-2 gap-3 sm:gap-5">
              {impactPhotos.slice(1).map((photo, index, photos) => {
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
                    <span aria-hidden className="pointer-events-none absolute -right-3 -bottom-3 z-0 size-28 rounded-2xl bg-orange-deep sm:size-40" />
                    {image}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream px-4 py-20 sm:px-8 lg:px-30">
        <p className="mx-auto w-fit rounded-full border border-line bg-white px-3 py-1 text-center text-xs font-medium text-muted">
          — Meet the Team —
        </p>
        <h2 className="mt-4 text-center text-4xl font-bold text-navy">The People Behind The Curve</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted">
          Passionate educators, industry professionals, and community builders committed to helping Africa&apos;s next generation of tech talent thrive.
        </p>
        <TeamCarousel />
      </section>
      <section className="mx-auto px-4 py-20 sm:px-8 lg:px-30">
        <p className="mx-auto w-fit rounded-full border border-orange px-3 py-1 text-xs font-semibold text-orange">
          — Questions —
        </p>
        <h2 className="mt-5 text-center text-4xl font-bold text-navy">Questions? We have answers.</h2>
        <p className="mt-3 text-center text-sm text-muted">
          Still not sure?{" "}
          <Link href="/contact" className="font-semibold text-orange underline underline-offset-2">
            Talk to an advisor
          </Link>{" "}
          — we reply within 24 hours.
        </p>
        <FaqList />
      </section>
      <section className="bg-charcoal px-6 py-20 text-center text-white">
        <p className="mx-auto w-fit rounded-full border border-orange px-3 py-1 text-xs font-semibold text-orange">
          — Stay in the loop —
        </p>
        <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">Get cohort updates, events &amp; resources.</h2>
        <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-white/70">
          No spam. Just the most useful things happening in Africa tech education, delivered monthly.
        </p>
        <NewsletterForm />
      </section>
    </div>
  );
}
