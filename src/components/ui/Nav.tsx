"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import Logo from "./Logo";
import MagneticButton from "./MagneticButton";
import MobileMenu from "./MobileMenu";
import { useAnchorScroll } from "@/lib/useAnchorScroll";

const LINKS = [
  { href: "#work", label: "Systems", index: "01" },
  { href: "#features", label: "Capability", index: "02" },
  { href: "#process", label: "Process", index: "03" },
  { href: "#contact", label: "Contact", index: "04" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollTo = useAnchorScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-[9000] transition-all duration-500",
          scrolled ? "py-3" : "py-6"
        )}
      >
        <div
          className={clsx(
            "mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 md:px-6",
            scrolled ? "glass mx-4 md:mx-auto" : "bg-transparent"
          )}
        >
          <a
            href="#top"
            data-cursor="hover"
            onClick={(e) => scrollTo(e, "#top")}
          >
            <Logo />
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-cursor="hover"
                onClick={(e) => scrollTo(e, link.href)}
                className="group flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
              >
                <span className="text-[10px] text-accent">{link.index}</span>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <MagneticButton
              href="#contact"
              onClick={(e) => scrollTo(e as React.MouseEvent<HTMLAnchorElement>, "#contact")}
              className="rounded-full border border-border-strong px-5 py-2 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
            >
              Request Access
            </MagneticButton>
          </div>

          <button
            aria-label="Toggle menu"
            data-cursor="hover"
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] md:hidden"
          >
            <span
              className={clsx(
                "h-px w-5 bg-fg transition-transform duration-300",
                menuOpen && "translate-y-[3px] rotate-45"
              )}
            />
            <span
              className={clsx(
                "h-px w-5 bg-fg transition-transform duration-300",
                menuOpen && "-translate-y-[3px] -rotate-45"
              )}
            />
          </button>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
