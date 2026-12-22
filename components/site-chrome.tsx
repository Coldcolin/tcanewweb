"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export function SiteChrome({ children }: { children: ReactNode }) {
  const apply = usePathname() === "/apply";

  return (
    <>
      {apply ? null : <Header />}
      <main id="content" className={apply ? "min-h-dvh bg-white" : "overflow-x-clip"}>
        {children}
      </main>
      {apply ? null : <Footer />}
    </>
  );
}
