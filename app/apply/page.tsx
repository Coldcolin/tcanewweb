import { Suspense } from "react";
import type { Metadata } from "next";
import { ApplicationFlow } from "@/components/application-flow";

export const metadata: Metadata = {
  title: "Apply",
  description: "Apply to a free program at The Curve Africa.",
};

export default function ApplyPage() {
  return (
    <Suspense fallback={<div className="flex min-h-dvh items-center justify-center text-sm font-semibold text-navy">Loading application…</div>}>
      <ApplicationFlow />
    </Suspense>
  );
}
