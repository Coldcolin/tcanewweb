import type { ReactNode } from "react";

export function HeroReveal({ children }: { children: ReactNode }) {
  return <div className="hero-rise">{children}</div>;
}
