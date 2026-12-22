"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

const words = ["skills", "expertise", "talent"];
const typeMs = 90;
const deleteMs = 55;
const holdMs = 1000;
const gapMs = 280;

export function HeroTypewriter() {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [count, setCount] = useState(words[0].length);
  const [deleting, setDeleting] = useState(false);
  const animate = mounted && !reduce;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!animate) return;
    const word = words[wordIndex];
    let delay = typeMs;
    if (!deleting && count === word.length) delay = holdMs;
    else if (deleting && count > 0) delay = deleteMs;
    else if (deleting && count === 0) delay = gapMs;

    const timeout = window.setTimeout(() => {
      if (!deleting) {
        if (count < word.length) setCount(count + 1);
        else setDeleting(true);
        return;
      }
      if (count > 0) {
        setCount(count - 1);
        return;
      }
      setDeleting(false);
      setWordIndex((wordIndex + 1) % words.length);
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [animate, count, deleting, wordIndex]);

  const shown = animate ? words[wordIndex].slice(0, count) : words[0];

  return (
    <span className="text-orange italic">
      {shown}
      {animate ? (
        <span
          aria-hidden
          className="ml-0.5 inline-block w-2 translate-y-px bg-navy align-[-0.08em]"
          style={{ height: "0.82em", animation: "caret 1s steps(1) infinite" }}
        />
      ) : null}
    </span>
  );
}
