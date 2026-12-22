import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { heroChips, programComparisons, programReasons, programs } from "@/lib/content";
import { CompanyBand } from "@/components/company-band";
import { CommunityImpact } from "@/components/community-impact";
import { ContactBand } from "@/components/contact-band";
import { FaqSection } from "@/components/faq-section";
import { HeroChip } from "@/components/hero-chip";
import { HiringPartners } from "@/components/hiring-partners";
import { NewsletterBand } from "@/components/newsletter-band";
import { ProgramCard } from "@/components/program-card";

export const metadata: Metadata = {
  title: "Programs",
  description: "Six free, project-based programs at The Curve Africa.",
};

const programOrder = [
  "product-design",
  "backend",
  "frontend",
  "product-management",
  "data-analytics",
  "quality-assurance",
];

const orderedPrograms = programOrder.flatMap((slug) => {
  const program = programs.find((item) => item.slug === slug);
  return program ? [program] : [];
});

export default function ProgramsPage() {
  return (
    <div>
      <section className="px-4 pt-14 pb-4 text-center sm:px-8 lg:px-30">
        <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-navy sm:text-5xl lg:text-6xl">
          Build the Skills. Shape Your Future.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base">
          Explore industry-focused programs designed to help you build practical technology skills, work on real projects, and prepare for opportunities in the tech industry.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/apply"
            className="inline-flex h-12 w-full max-w-xs items-center justify-center rounded-full bg-orange px-8 text-base font-semibold text-white shadow-[4px_6px_0_var(--color-slate)] hover:bg-orange-deep sm:w-auto sm:min-w-60"
          >
            Apply Now
          </Link>
          <a
            href="#programs"
            className="inline-flex h-12 w-full max-w-xs items-center justify-center rounded-full border border-slate bg-white px-8 text-base font-semibold text-ink shadow-[4px_6px_0_var(--color-slate)] hover:bg-cream sm:w-auto sm:min-w-60"
          >
            Explore Programs
          </a>
        </div>
        <figure className="relative mx-auto mt-10 max-w-6xl overflow-hidden rounded-[2rem]">
          <Image
            src="/images/programs.png"
            alt="A class gathered around a coding lesson"
            width={4960}
            height={2168}
            priority
            className="h-auto w-full"
          />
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

      <section id="programs" className="scroll-mt-24 bg-white px-4 py-20 sm:px-8 lg:px-30">
        <p className="mx-auto w-fit rounded-full border border-line bg-white px-3 py-1 text-center text-xs font-medium text-muted">
          — Programs Categories —
        </p>
        <h2 className="mt-4 text-center text-4xl font-bold tracking-tight text-navy">Find a program that fits your goals</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-muted">
          Practical, project-based learning that prepares you for real opportunities. Choose your path and take the next step in your career.
        </p>
        <div className="mt-10 grid items-stretch gap-8 md:grid-cols-2 xl:grid-cols-3">
          {orderedPrograms.map((program) => (
            <ProgramCard key={program.slug} program={program} showMeta={false} />
          ))}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-8 lg:px-30">
        <p className="mx-auto w-fit rounded-full border border-line bg-white px-3 py-1 text-center text-xs font-medium text-muted">
          — Program Comparison —
        </p>
        <h2 className="mt-4 text-center text-4xl font-bold text-navy">Find the Right Program for You</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-7 text-muted">
          Explore our programs, compare what each offers, and choose the learning path that aligns with your goals, interests, and career aspirations.
        </p>
        <div className="mx-auto mt-10 overflow-x-auto">
          <table className="w-full border-separate border-spacing-0 text-left text-sm h-[60vh] max-h-[60vh]">
            <thead>
              <tr>
                <th className=" bg-navy px-5 py-4 font-bold text-white">Program</th>
                <th className="bg-slate/15 px-5 py-4 font-bold text-navy">Duration</th>
                <th className="bg-white px-5 py-4 font-bold text-navy">Learning Mode</th>
                <th className="bg-white px-5 py-4 font-bold text-navy">Career Outcome</th>
                <th className=" bg-white px-5 py-4 font-bold text-navy">Certificate</th>
              </tr>
            </thead>
            <tbody>
              {programComparisons.map((row, index) => {
                const last = index === programComparisons.length - 1;
                return (
                  <tr key={row.program}>
                    <th className={`bg-navy px-5 py-4 font-semibold text-white ${last ? "" : ""}`}>{row.program}</th>
                    <td className="border-t border-line bg-slate/10 px-5 py-4 text-ink">{row.duration}</td>
                    <td className="border-t border-line bg-white px-5 py-4 text-ink">{row.mode}</td>
                    <td className="border-t border-line bg-white px-5 py-4 text-ink">{row.outcome}</td>
                    <td className={`border-t border-line bg-white px-5 py-4 text-ink ${last ? "" : ""}`}>{row.certificate}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white py-20 px-4 pb-20 sm:px-8 lg:px-30">
        <p className="mx-auto w-fit rounded-full border border-line bg-white px-3 py-1 text-center text-xs font-medium text-muted">
          — Why this program —
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl text-center text-4xl font-bold leading-tight text-navy">
          Built to help you learn, build, and become job-ready.
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm leading-7 text-muted">
          Go beyond theory with practical learning, real projects, expert guidance, and a community that helps you grow from where you are to where you want to be.
        </p>
        <div className="mx-auto mt-10 grid items-stretch gap-6 lg:grid-cols-2">
          <Image
            src="/images/Frame%201142%20(1).png"
            alt="An instructor teaching a classroom"
            width={1532}
            height={985}
            className="h-full max-h-144 w-full rounded-4xl object-cover"
          />
          <ol className="grid content-between gap-4">
            {programReasons.map((reason, index) => (
              <li key={reason.n} className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${reason.tone}`}>
                  <ReasonIcon index={index} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-navy">{reason.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{reason.body}</p>
                </div>
                <span className="text-2xl font-bold text-navy/15" aria-hidden>
                  {reason.n}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CommunityImpact />
      <HiringPartners />
      <FaqSection />
      <ContactBand />
      <NewsletterBand />
    </div>
  );
}

function ReasonIcon({ index }: { index: number }) {
  const svg = { viewBox: "0 0 24 24", className: "size-5", fill: "none", "aria-hidden": true as const };
  if (index === 1) {
    return (
      <svg {...svg} stroke="currentColor" strokeWidth="1.7">
        <path d="M12 20V11" strokeLinecap="round" />
        <path d="M12 13c0-3.2 2.2-5.4 6-6-1 4.2-3 6-6 6z" strokeLinejoin="round" />
        <path d="M12 15c0-2.4-1.8-4.2-5-4.8.8 3.2 2.4 4.8 5 4.8z" strokeLinejoin="round" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg {...svg} stroke="currentColor" strokeWidth="1.7">
        <path d="M5 19V9l7-4 7 4v10" strokeLinejoin="round" />
        <path d="M9 19v-6h6v6" strokeLinejoin="round" />
      </svg>
    );
  }
  if (index === 3) {
    return (
      <svg {...svg} stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="12" r="7" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg {...svg} stroke="currentColor" strokeWidth="1.7">
      <path d="m12 3 1.4 4.2L18 8.5l-3.4 2.8 1.2 4.2L12 13.2 8.2 15.5l1.2-4.2L6 8.5l4.6-.3L12 3z" strokeLinejoin="round" />
    </svg>
  );
}
