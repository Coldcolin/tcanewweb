"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";

const float = {
  duration: 5,
  repeat: Infinity,
  ease: "easeInOut" as const,
};

export function HeroActions() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const still = !mounted || reduce !== false;

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative mx-auto mt-7 max-w-6xl px-6">
      <div className="pointer-events-none absolute top-1/2 left-6 hidden -translate-y-1/2 md:block lg:left-10">
        <motion.div
          animate={still ? undefined : { x: [0, 8, 0], y: [0, 8, 0], rotate: [0, -6, 0] }}
          transition={still ? undefined : float}
        >
          <Image src="/images/Vector (1).png" alt="" width={167} height={193} className="h-14 w-auto" />
        </motion.div>
      </div>
      <div className="pointer-events-none absolute top-1/2 right-6 hidden -translate-y-1/2 md:block lg:right-10">
        <motion.div
          animate={still ? undefined : { x: [0, -8, 0], y: [0, -8, 0], rotate: [0, 6, 0] }}
          transition={still ? undefined : float}
        >
          <Image src="/images/Vector (2).png" alt="" width={61} height={76} className="h-16 w-auto" />
        </motion.div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/apply"
          className="inline-flex h-12 w-full max-w-xs items-center justify-center rounded-full bg-orange px-8 text-base font-semibold text-white shadow-[4px_6px_0_var(--color-slate)] hover:bg-orange-deep sm:w-auto sm:min-w-60"
        >
          Apply Now
        </Link>
        <Link
          href="/programs"
          className="inline-flex h-12 w-full max-w-xs items-center justify-center rounded-full border border-slate bg-white px-8 text-base font-semibold text-ink shadow-[4px_6px_0_var(--color-slate)] hover:bg-cream sm:w-auto sm:min-w-60"
        >
          Explore Programs
        </Link>
      </div>
    </div>
  );
}
