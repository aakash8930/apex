"use client";

import { lenisRef } from "@/lib/lenisInstance";

export function useAnchorScroll() {
  return (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    const target = href === "#top" ? 0 : document.querySelector(href);
    if (lenisRef.current && target !== null) {
      lenisRef.current.scrollTo(target as HTMLElement | number, {
        offset: href === "#top" ? 0 : -88,
        duration: 1.4,
      });
    } else if (target instanceof HTMLElement) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };
}
