"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const spring = { type: "spring" as const, stiffness: 320, damping: 24 };
const restShadow = "0 8px 18px color-mix(in srgb, var(--color-ink) 12%, transparent)";
const liftShadow = "0 22px 40px color-mix(in srgb, var(--color-ink) 28%, transparent)";

const photos = [
  {
    src: "/images/techfair/hero-stories.jpg",
    alt: "The Curve Africa team in front of the Impact Stories board",
    imageClassName: "object-[center_30%]",
    className: "top-[18%] left-0 aspect-[2/1] w-[32%]",
    rotate: -1,
    z: 1,
  },
  {
    src: "/images/techfair/hero-group.jpg",
    alt: "Guests around a laptop in front of a map of Africa at Tech Fair",
    imageClassName: "object-center",
    className: "top-[10%] left-[16%] aspect-[4/3] w-[30%]",
    rotate: -2,
    z: 2,
  },
  {
    src: "/images/techfair/hero-crowd.jpg",
    alt: "The crowd at The Curve Africa Tech Fair",
    imageClassName: "object-center",
    className: "top-[12%] left-[44%] aspect-[4/3] w-[26%]",
    rotate: 1,
    z: 2,
  },
  {
    src: "/images/techfair/hero-panel.jpg",
    alt: "A Tech Fair panel with Divest, Fincra, and Kora",
    imageClassName: "object-[78%_center]",
    className: "top-[14%] left-[66%] aspect-[4/3] w-[32%]",
    rotate: 2,
    z: 1,
  },
  {
    src: "/images/techfair/hero-center.jpg",
    alt: "Two speakers at The Curve Africa Tech Fair",
    imageClassName: "object-center",
    className: "top-[2%] left-[33%] aspect-[5/4] w-[30%]",
    rotate: 3,
    z: 3,
    framed: true,
  },
];

function HeroPhoto({
  photo,
  index,
  hovered,
  reduce,
  onEnter,
  onLeave,
}: {
  photo: (typeof photos)[number];
  index: number;
  hovered: number | null;
  reduce: boolean;
  onEnter: (index: number) => void;
  onLeave: (index: number) => void;
}) {
  const active = hovered === index;
  const dimmed = hovered !== null && !active;
  const framed = "framed" in photo && photo.framed;
  const radius = framed ? "rounded-[1.15rem]" : "rounded-[1rem]";

  return (
    <motion.div
      className={`absolute ${framed ? `${radius} bg-white p-[5px]` : ""} ${photo.className}`}
      style={{ zIndex: active ? 30 : photo.z }}
      initial={reduce ? { rotate: photo.rotate } : { scale: 1, rotate: photo.rotate, opacity: 1 }}
      animate={
        reduce
          ? { rotate: photo.rotate }
          : {
              scale: active ? 1.06 : dimmed ? 0.98 : 1,
              rotate: active ? 0 : photo.rotate,
              opacity: dimmed ? 0.82 : 1,
            }
      }
      transition={reduce ? { duration: 0 } : spring}
      onHoverStart={() => onEnter(index)}
      onHoverEnd={() => onLeave(index)}
    >
      <div
        className={`pointer-events-none absolute inset-0 ${radius} transition-shadow duration-500 ease-[cubic-bezier(0.22,_1,_0.36,_1)]`}
        style={{ boxShadow: !reduce && active ? liftShadow : restShadow }}
      />
      <div className={`relative h-full w-full overflow-hidden ${framed ? "rounded-[0.85rem]" : "rounded-[1rem]"}`}>
        <motion.div className="h-full w-full" initial={false} animate={{ scale: !reduce && active ? 1.08 : 1 }} transition={reduce ? { duration: 0 } : spring}>
          <Image
            src={photo.src}
            alt={photo.alt}
            width={900}
            height={640}
            className={`h-full w-full object-cover ${photo.imageClassName}`}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export function TechFairHeroCollage() {
  const [hovered, setHovered] = useState<number | null>(null);
  const reduce = useReducedMotion();

  return (
    <div className="relative mx-auto aspect-[3.4/1] w-full">
      <span className="absolute left-[16%] top-0 z-40 -rotate-2">
        <span className="relative block rounded-full bg-orange px-3 py-1 text-xs font-bold text-white sm:px-3.5 sm:py-1.5 sm:text-sm">
          @TF’2026
          <span className="absolute -bottom-1 right-3 size-2.5 rotate-45 bg-orange" />
        </span>
      </span>
      {photos.map((photo, index) => (
        <HeroPhoto
          key={photo.src}
          photo={photo}
          index={index}
          hovered={hovered}
          reduce={Boolean(reduce)}
          onEnter={setHovered}
          onLeave={(leaving) => setHovered((current) => (current === leaving ? null : current))}
        />
      ))}
      <svg viewBox="0 0 24 24" className="pointer-events-none absolute right-[1%] bottom-0 z-40 size-5 rotate-12 text-gold sm:size-7" aria-hidden>
        <path fill="currentColor" d="M12 1.8 14.7 8l6.6.6-5 4.3 1.5 6.4L12 16.1 6.2 19.3 7.7 12.9 2.7 8.6 9.3 8 12 1.8z" />
      </svg>
    </div>
  );
}
