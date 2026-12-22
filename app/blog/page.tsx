import type { Metadata } from "next";
import { BlogBand } from "@/components/blog-band";
import { ContactBand } from "@/components/contact-band";
import { NewsletterBand } from "@/components/newsletter-band";

export const metadata: Metadata = {
  title: "Blog",
  description: "Programmes, student stories, and Tech Fair moments from The Curve Africa.",
};

export default function BlogPage() {
  return (
    <div>
      <BlogBand />
      <ContactBand />
      <NewsletterBand />
    </div>
  );
}
