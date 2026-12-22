import type { Metadata } from "next";
import { BlogBand } from "@/components/blog-band";
import { ContactBand } from "@/components/contact-band";
import { GalleryGrid } from "@/components/gallery-grid";
import { GalleryHero, GallerySpotlight } from "@/components/gallery-hero";
import { NewsletterBand } from "@/components/newsletter-band";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Moments from classes, community days, and the Tech Fair at The Curve Africa.",
};

export default function GalleryPage() {
  return (
    <div>
      <GalleryHero />
      <GallerySpotlight />
      <section id="moments" className="mx-auto max-w-6xl scroll-mt-28 px-4 py-12 sm:px-8">
        <GalleryGrid />
      </section>
      <BlogBand />
      <ContactBand />
      <NewsletterBand />
    </div>
  );
}
