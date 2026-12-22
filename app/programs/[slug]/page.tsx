import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { programBySlug, programDetailBySlug, programs } from "@/lib/content";
import { ProgramDetailView } from "@/components/program-detail";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return programs.map((program) => ({ slug: program.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const program = programBySlug(slug);
  if (!program) return { title: "Program" };
  return { title: program.title, description: program.summary };
}

export default function ProgramPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="px-4 py-24 text-center text-sm font-semibold text-navy">Loading program…</div>}>
      <ProgramDetailPage params={params} />
    </Suspense>
  );
}

async function ProgramDetailPage({ params }: Props) {
  const { slug } = await params;
  const program = programBySlug(slug);
  const detail = programDetailBySlug(slug);
  if (!program || !detail) notFound();

  return <ProgramDetailView program={program} detail={detail} />;
}
