import { NewsletterForm } from "@/components/newsletter-form";

export function NewsletterBand() {
  return (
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
  );
}
