import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ProgramTone } from "@/lib/content";

const tones: Record<ProgramTone, string> = {
  gold: "bg-gold text-navy",
  lilac: "bg-lilac text-navy",
  orange: "bg-orange text-white",
  sage: "bg-sage text-navy",
  sky: "bg-sky text-navy",
  blush: "bg-blush text-navy",
};

export function PillLink({
  href,
  children,
  tone = "orange",
  variant = "solid",
}: {
  href: string;
  children: ReactNode;
  tone?: ProgramTone;
  variant?: "solid" | "white";
}) {
  const style =
    variant === "white"
      ? "bg-white text-ink shadow-[0_8px_24px_rgba(20,32,51,0.08)]"
      : tones[tone];
  return (
    <Link
      href={href}
      // className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold ${style}`}
      className="inline-flex h-12 min-w-60 items-center justify-center rounded-full bg-orange px-8 text-base font-semibold text-white shadow-[4px_6px_0_var(--color-slate)] hover:bg-orange-deep"
    >
      {children}
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-center text-xs font-medium text-muted">{children}</p>;
}

export const glassCard = "liquid-glass relative flex-1 overflow-visible rounded-[2rem] px-8 py-8";

export function SparkUnderline({ flip = false }: { flip?: boolean }) {
  return (
    <span
      className={`relative mx-auto mt-1 block aspect-[558/152] w-36 overflow-hidden${flip ? " scale-x-[-1]" : ""}`}
      aria-hidden
    >
      <Image
        src="/images/img3-64327ffe%20(1)%202.png"
        alt=""
        width={657}
        height={660}
        className="absolute top-[-177.6%] left-[-10.22%] h-auto w-[117.74%] max-w-none"
      />
    </span>
  );
}

export function CodeDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path
        d="M18 14 8 24l10 10M30 14l10 10-10 10"
        fill="none"
        stroke="#f47820"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function NoteDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 46 52" className={className} aria-hidden>
      <path d="M6 6h26l8 8v32H6V6z" fill="#ffe08a" stroke="#e2b423" strokeWidth="1.5" />
      <path d="M32 6v8h8" fill="#f6c94a" />
      <path d="M12 22h16M12 28h12" stroke="#c49212" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
