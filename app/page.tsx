import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";

export const metadata: Metadata = {
  title: "The Curve Africa",
  description: "Build the skills Africa's tech economy demands, for free.",
};

export default function Page() {
  return <HomePage />;
}
