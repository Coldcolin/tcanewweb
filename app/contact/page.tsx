import type { Metadata } from "next";
import { ContactPageHero } from "@/components/contact-page-hero";
import { ContactVisit } from "@/components/contact-visit";
import { FaqSection } from "@/components/faq-section";
import { NewsletterBand } from "@/components/newsletter-band";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to The Curve Africa about applying, partnerships, or a visit to the hub.",
};

export default function ContactPage() {
  return (
    <div>
      <ContactPageHero />
      <ContactVisit />
      <FaqSection />
      <NewsletterBand />
    </div>
  );
}
