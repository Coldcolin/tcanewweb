import Link from "next/link";
import { FaqList } from "@/components/faq-list";
import type { ProgramFaq } from "@/lib/content";

export function FaqSection({
  items,
  eyebrow = "Questions",
}: {
  items?: readonly ProgramFaq[];
  eyebrow?: string;
}) {
  return (
    <section className="mx-auto px-4 py-20 sm:px-8 lg:px-30">
      <p className="mx-auto w-fit rounded-full border border-orange px-3 py-1 text-xs font-semibold text-orange">
        — {eyebrow} —
      </p>
      <h2 className="mt-5 text-center text-4xl font-bold text-navy">Questions? We have answers.</h2>
      <p className="mt-3 text-center text-sm text-muted">
        Still not sure?{" "}
        <Link href="/contact" className="font-semibold text-orange underline underline-offset-2">
          Talk to an advisor
        </Link>{" "}
        — we reply within 24 hours.
      </p>
      <FaqList items={items} />
    </section>
  );
}
