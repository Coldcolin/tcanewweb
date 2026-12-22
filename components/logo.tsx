import Image from "next/image";
import Link from "next/link";

export function Mark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <circle cx="16" cy="16" r="16" fill="#f47820" />
      <path
        d="M21.5 9.5a8.2 8.2 0 1 0 .2 13.2"
        fill="none"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Logo({ tone = "ink" }: { tone?: "ink" | "white" }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2">
      {/* <Mark />
      <span className={`text-[15px] font-bold tracking-tight ${tone === "white" ? "text-white" : "text-ink"}`}>
        The Curve
        <span className={`ml-1 font-semibold ${tone === "white" ? "text-white/70" : "text-muted"}`}>Africa</span>
      </span> */}
      <Image
        src="/images/TheCurveLogo.png"
        alt="The Curve by Loira"
        width={200}
        height={100}
        className={`h-14 w-auto ${tone === "white" ? "invert hue-rotate-180" : ""}`}
      />
    </Link>
  );
}
