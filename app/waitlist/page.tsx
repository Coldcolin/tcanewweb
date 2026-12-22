import type { Metadata } from "next";
import { WaitlistForm } from "@/components/waitlist-form";

export const metadata: Metadata = {
  title: "Join waitlist",
  description: "Get the next cohort and Tech Fair announcement from The Curve Africa.",
};

export default function WaitlistPage() {
  return (
    <div className="mx-auto max-w-xl px-6 py-16">
      <h1 className="text-4xl font-bold">Join the waitlist</h1>
      <p className="mt-3 text-muted">We&apos;ll write when the next cohort opens and when Tech Fair dates are set.</p>
      <div className="mt-8">
        <WaitlistForm />
      </div>
    </div>
  );
}
