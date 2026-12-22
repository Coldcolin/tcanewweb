import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Lexend, Playpen_Sans_Hebrew, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "@/components/site-chrome";
import { SmoothScroll } from "@/components/smooth-scroll";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const playpen = Playpen_Sans_Hebrew({
  variable: "--font-playpen-sans",
  subsets: ["latin"],
  weight: "700",
});

const lexend = Lexend({
  variable: "--font-lexend-sans",
  subsets: ["latin"],
  weight: "600",
});

export const metadata: Metadata = {
  title: {
    default: "The Curve Africa",
    template: "%s · The Curve Africa",
  },
  description:
    "A premium technology institute training designers, engineers, and product thinkers in Lagos and online across Africa — for free.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${playpen.variable} ${lexend.variable} h-full antialiased`}>
      <body className="min-h-full text-ink">
        <SmoothScroll>
          <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
            Skip to content
          </a>
          <SiteChrome>{children}</SiteChrome>
        </SmoothScroll>
      </body>
    </html>
  );
}
