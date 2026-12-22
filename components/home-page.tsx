"use client";
import { useState, useEffect, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { pillars, programs, sponsors, techFairCards } from "@/lib/content";
import { LearningToggle } from "@/components/learning-toggle";
import { GraduateCarousel } from "@/components/graduate-carousel";
import { HeroActions } from "@/components/hero-actions";
import { HeroTypewriter } from "@/components/hero-typewriter";
import { ProgramCard } from "@/components/program-card";
import { CompanyBand } from "@/components/company-band";
import { CommunityImpact } from "@/components/community-impact";
import { ContactBand } from "@/components/contact-band";
import { FaqSection } from "@/components/faq-section";
import { NewsletterBand } from "@/components/newsletter-band";
import { PillLink, SparkUnderline, glassCard } from "@/components/ui";
import { motion, useReducedMotion } from "motion/react";

const float = {
  duration: 5,
  repeat: Infinity,
  ease: "easeInOut" as const,
};

const pillarTones = {
  navy: {
    card: "bg-card-navy",
    first: "text-white",
    rest: "text-card-muted",
  },
  orange: {
    card: "bg-card-orange",
    first: "text-card-orange-ink",
    rest: "text-card-orange-ink",
  },
  coral: {
    card: "bg-card-coral",
    first: "text-card-coral-ink",
    rest: "text-card-coral-ink",
  },
} as const;

const techFairCardVisuals = [
  { iconBg: "bg-sage", arrowBg: "bg-sage/50", icon: "document" },
  { iconBg: "bg-gold/40", arrowBg: "bg-gold/20", icon: "star" },
  { iconBg: "bg-lilac", arrowBg: "bg-lilac/50", icon: "people" },
  { iconBg: "bg-gold/25", arrowBg: "bg-gold/15", icon: "image" },
] as const;

function TechFairIcon({ name }: { name: (typeof techFairCardVisuals)[number]["icon"] }) {
  const svg = {
    viewBox: "0 0 24 24",
    className: "h-5 w-5",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "document") {
    return (
      <svg {...svg}>
        <path d="M7 3.8h6.2L18.5 9V20a1.2 1.2 0 0 1-1.2 1.2H7.2A1.2 1.2 0 0 1 6 20V5a1.2 1.2 0 0 1 1-1.2z" />
        <path d="M13 3.8V9h5.2M9 13h6M9 16.2h4" />
      </svg>
    );
  }

  if (name === "star") {
    return (
      <svg {...svg}>
        <path d="M12 3.6 14 8l4.8.7-3.5 3.4.8 4.8L12 14.6 7.9 16.9l.8-4.8L5.2 8.7 10 8l2-4.4z" />
      </svg>
    );
  }

  if (name === "people") {
    return (
      <svg {...svg}>
        <path d="M16 20.5v-1.6a3.4 3.4 0 0 0-3.4-3.4H7.4A3.4 3.4 0 0 0 4 18.9v1.6" />
        <circle cx="10" cy="8" r="3.1" />
        <path d="M20.5 20.5v-1.4a3.2 3.2 0 0 0-2.4-3.1" />
        <path d="M15.2 4.9a3.1 3.1 0 0 1 0 6.2" />
      </svg>
    );
  }

  return (
    <svg {...svg}>
      <rect x="4" y="5.5" width="16" height="13" rx="1.6" />
      <circle cx="8.5" cy="9.5" r="1.2" />
      <path d="M4.8 16.2 8.8 12.6l2.7 2.3 2.2-1.8 5.2 4" />
    </svg>
  );
}

export function HomePage() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const still = !mounted || reduce !== false;

  useEffect(() => {
    setMounted(true);
  }, []);
  return (
    <>
      <section className="pb-12 pt-14 border-b border-line bg-cream">
          <div className="mx-auto px-4 text-center sm:px-8 lg:px-30">
          <h1 className="text-3xl font-bold leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-6xl">
            <span className="sr-only">Build the skills Africa&apos;s tech economy demands, for FREE</span>
            <span aria-hidden>
              Build the <HeroTypewriter />
              <br />
              Africa&apos;s tech economy
              <br />
              demands, for <span className="text-orange italic">FREE</span>
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-lg">
            The Curve Africa is a premium technology institute training the next generation of designers, engineers, and product thinkers through immersive, industry-led programs — physical in Lagos, and online across the continent.
          </p>
          </div>
          <HeroActions />
          <div className="relative mx-auto mt-10 max-w-3xl px-6">
            <Image
              src="/images/homehero.JPG"
              alt="The Curve Africa cohort gathered outside the building"
              width={4032}
              height={3024}
              priority
              className="h-80 w-full rounded-2xl object-cover object-[center_70%] sm:h-105"
            />
            <span className="absolute top-8 left-4 flex max-w-46 -translate-y-1/3 items-center gap-2 rounded-xl bg-white px-2 py-2 text-left text-[11px] shadow sm:top-12 sm:left-4 sm:max-w-none sm:px-3 sm:py-3 sm:text-xs">
              <Image
                src="/images/industryicon.png"
                alt=""
                width={80}
                height={80}
                aria-hidden
                className="h-6 w-6 shrink-0 sm:h-8 sm:w-8"
              />
              <span>
                <strong className="block text-ink">Industry Certificate</strong>
                <span className="text-muted text-[11px] sm:text-xs">Recognized across Africa</span>
              </span>
            </span>
            <span className="absolute bottom-2 left-2 rounded-xl bg-[#F97316] px-3 py-2 text-left text-white sm:bottom-6 sm:left-12 sm:px-4 sm:py-3">
              <strong className="block text-base leading-none sm:text-lg">95%</strong>
              <span className="mt-1 block text-[11px] font-medium sm:text-xs">Job placement rate</span>
            </span>
            <span className="absolute right-4 bottom-16 rounded-2xl bg-white px-2 py-1.5 text-left text-[11px] shadow sm:right-4 sm:bottom-20 sm:px-3 sm:py-2 sm:text-xs">
              <span className="flex gap-0.5 text-orange" aria-hidden>
                {Array.from({ length: 5 }, (_, index) => (
                  <svg key={index} viewBox="0 0 20 20" className="h-3 w-3 fill-current">
                    <path d="m10 1.6 2.2 5.1 5.5.5-4.2 3.6 1.3 5.4L10 13.4 5.2 16.2l1.3-5.4L2.3 7.2l5.5-.5L10 1.6z" />
                  </svg>
                ))}
              </span>
              <strong className="mt-1 block text-ink">4.9 / 5 Rating</strong>
              <span className="text-muted">From 400+ graduates</span>
            </span>
          </div>
      </section>

      <CompanyBand />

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

      <section className="bg-white py-10">
        <div className="mx-auto px-4 pb-20 sm:px-8 lg:px-30">
          <p className="mx-auto w-fit rounded-full border border-line bg-white px-3 py-1 text-center text-xs font-medium text-muted">
            — Featured Programs —
          </p>
          <h2 className="mt-4 text-center text-4xl font-bold tracking-tight">Learn Today, Lead Tomorrow.</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted">
            Practical, project-based learning that prepares you for real opportunities. Choose your path and take the next step in your career.
          </p>
          <div className="mt-10 grid items-stretch gap-8 md:grid-cols-3 xl:grid-cols-3">
            {programs.map((program) => (
              <ProgramCard key={program.slug} program={program} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="relative mx-auto px-4 pb-20 sm:px-8 lg:px-10">
        <div className="pointer-events-none absolute top-1/3 right-6 hidden -translate-y-1/2 md:block lg:right-30">
            <motion.div
              animate={still ? undefined : { x: [0, -8, 0], y: [0, -8, 0], rotate: [0, 6, 0] }}
              transition={still ? undefined : float}
            >
              <Image src="/images/Vector (2).png" alt="" width={61} height={76} className="h-16 w-auto" />
            </motion.div>
          </div>
        <div className="pointer-events-none absolute bottom-50 left-6 hidden -translate-y-1/2 md:block lg:left-30">
            <motion.div
              animate={still ? undefined : { x: [0, -8, 0], y: [0, -8, 0], rotate: [0, 6, 0] }}
              transition={still ? undefined : float}
            >
              <Image src="/images/Vector (2).png" alt="" width={61} height={76} className="h-16 w-auto" />
            </motion.div>
          </div>
          <div className="pointer-events-none absolute top-1/3 left-6 hidden -translate-y-1/2 md:block lg:left-30">
            <motion.div
              animate={still ? undefined : { x: [0, 8, 0], y: [0, 8, 0], rotate: [0, -6, 0] }}
              transition={still ? undefined : float}
            >
              <Image src="/images/Vector (1).png" alt="" width={167} height={193} className="h-14 w-auto" />
            </motion.div>
          </div>
          <div className="pointer-events-none absolute bottom-50 right-6 hidden -translate-y-1/2 md:block lg:right-30">
            <motion.div
              animate={still ? undefined : { x: [0, 8, 0], y: [0, 8, 0], rotate: [0, -6, 0] }}
              transition={still ? undefined : float}
            >
              <Image src="/images/Vector (1).png" alt="" width={167} height={193} className="h-14 w-auto" />
            </motion.div>
          </div>
          <p className="mx-auto w-fit rounded-full border border-line bg-white px-3 py-1 text-center text-xs font-medium text-muted">What We Offer</p>
          <h2 className="mt-2 text-center text-4xl font-bold">How We Help You Grow</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-6 text-muted">
            We create opportunities for people and organizations to thrive in the digital economy through practical tech education, career development, industry training, and meaningful community experiences.
          </p>
          <ol className="pillar-stack mx-auto mt-8 w-full max-w-240.5 lg:max-w-[min(60.125rem,calc(100%-22rem))]">
            {pillars.map((pillar, index) => {
              const tone = pillarTones[pillar.tone];
              return (
                <li
                  key={pillar.n}
                  className={`pillar-card mx-auto flex flex-col rounded-[14px] px-5 pt-6 pb-6 sm:px-8 sm:pt-8 sm:pb-8 ${tone.card}`}
                  style={
                    {
                      "--pillar-i": index,
                      "--pillar-z": index + 1,
                      "--pillar-top": `calc(5.75rem + ${index} * 0.625rem)`,
                      "--pillar-top-md": `calc(10.3rem + ${index} * 0.625rem)`,
                    } as CSSProperties
                  }
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="min-w-0 max-w-56 text-xl font-bold leading-tight text-white sm:text-2xl">
                      {pillar.lines[0]}
                      <span className={`mt-0.5 block ${tone.rest}`}>{pillar.lines[1]}</span>
                    </h3>
                    <span className={`shrink-0 font-playpen text-4xl font-bold leading-none sm:text-5xl ${tone.rest}`}>{pillar.n}</span>
                  </div>
                  {pillar.body ? <p className="mt-auto text-sm leading-6 text-white">{pillar.body}</p> : null}
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className=" ">
        <div className="mx-auto grid items-center gap-10 px-4 py-20 sm:px-8 lg:grid-cols-2 lg:px-30">
          <Image
            src="/images/Frame%201142.png"
            alt="A cohort gathered outdoors"
            width={2549}
            height={2655}
            className="h-full w-full rounded-4xl object-cover"
          />
          <div className="h-full">
          <p className="liquid-glass mx-auto w-fit rounded-full px-3 py-1 text-center text-xs font-medium text-muted">- Learning experience - </p>
            <h2 className="mt-2 text-2xl text-navy font-bold leading-tight">Learning That Meets You Where You Are</h2>
            <p className="mt-4 leading-7 text-muted">
              Whether you&apos;re a university graduate or a secondary school graduate ready to go all-in, or a working professional carving out your future — we built a track for you.
            </p>
            <div className="mt-6">
              <LearningToggle />
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-charcoal py-20 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,color-mix(in_srgb,var(--color-orange)_34%,transparent),transparent_62%)]"
        />
        <div className="relative">
          <GraduateCarousel />
        </div>
      </section>

      <CommunityImpact />

      <section className="bg-charcoal px-4 py-20 text-white sm:px-8 lg:px-30">
        <div className="mx-auto grid items-center gap-10 px-0 lg:grid-cols-2 lg:px-6">
          <div>
            <p className="w-fit rounded-full border border-orange px-3 py-1 text-xs font-semibold text-orange">
              — Events Spotlight —
            </p>
            <h2 className="mt-4 max-w-md text-4xl font-bold leading-tight">Celebrating Innovation Showcasing the Future</h2>
            <p className="mt-4 max-w-md leading-7 text-white/75">
              Every year, our graduates unveil their capstone projects to industry leaders, investors, and hiring companies. The Tech Fair features workshops, panel sessions, startup pitches, and the energy that defines a generation.
            </p>
            <div className="mt-6">
              <PillLink href="/techfair">View Tech Fair</PillLink>
            </div>
          </div>
          <Image
            src="/images/Frame%201175.png"
            alt="Graduates presenting on stage at Tech Fair"
            width={1200}
            height={800}
            className="h-72 w-full rounded-4xl object-cover sm:h-80"
          />
        </div>
        <ul className="mx-auto mt-12 grid items-stretch gap-4 px-0 sm:grid-cols-2 lg:grid-cols-4 lg:px-6">
          {techFairCards.map((card, index) => {
            const visual = techFairCardVisuals[index];
            return (
              <li key={card.title} className="h-full">
                <Link
                  href={card.href}
                  className="flex h-full min-h-72 flex-col rounded-3xl bg-white p-6 text-ink"
                >
                  <span className={`grid h-11 w-11 place-items-center rounded-2xl text-navy ${visual.iconBg}`}>
                    <TechFairIcon name={visual.icon} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{card.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-muted">{card.body}</p>
                  <span
                    className={`mt-6 grid h-10 w-10 place-items-center self-end rounded-full text-navy ${visual.arrowBg}`}
                    aria-hidden
                  >
                    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M6 14 14 6M9 6h5v5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mx-auto mt-12 px-0 lg:px-6">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-semibold">Sponsors</p>
            <Link href="/techfair" className="inline-flex items-center gap-1 text-sm font-semibold text-orange">
              View all our sponsors
              <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M5 10h10M11 6l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
          <ul className="mt-4 flex flex-wrap justify-around items-center gap-x-8 gap-y-4 border border-line rounded-2xl p-4">
            {sponsors.map((sponsor) =>
              sponsor.src ? (
                <li key={sponsor.name}>
                  <Image
                    src={sponsor.src}
                    alt={sponsor.name}
                    width={sponsor.width ?? 160}
                    height={sponsor.height ?? 48}
                    className={`${sponsor.className ?? "h-8"} w-auto object-contain`}
                  />
                </li>
              ) : null,
            )}
          </ul>
        </div>
      </section>

      <FaqSection />
      <ContactBand />
      <NewsletterBand />
    </>
  );
}

