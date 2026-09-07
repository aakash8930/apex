"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "@/components/ui/MagneticButton";
import { useAnchorScroll } from "@/lib/useAnchorScroll";

gsap.registerPlugin(ScrollTrigger);

const EASE = [0.16, 1, 0.3, 1] as const;

const titleLine1 = ["Engineered"];
const titleLine2 = ["at", "the", "limit."];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.15 },
  },
};

const word = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: 0.9, ease: EASE } },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const scrollTo = useAnchorScroll();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(videoWrapRef.current, {
        scale: 1.12,
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[640px] w-full items-end overflow-hidden bg-bg"
    >
      <div ref={videoWrapRef} className="absolute inset-0 will-change-transform">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/video/poster.jpg"
        >
          <source src="/video/hero-clip.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/50 to-bg/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg/70 via-transparent to-bg/40" />
        <div className="pointer-events-none absolute inset-0 [box-shadow:inset_0_0_180px_60px_rgba(10,10,11,0.9)]" />
      </div>

      {/* faint HUD grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-28 md:px-10 md:pb-36">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          className="mb-6 flex items-center gap-2 text-xs tracking-[0.25em] text-muted uppercase"
        >
          <span className="status-dot" />
          Precision Engineering Division
        </motion.p>

        <h1 className="font-display text-[13vw] leading-[0.95] font-semibold sm:text-[9vw] md:text-[7vw] lg:text-[6.2vw]">
          <span className="block overflow-hidden">
            <motion.span
              variants={container}
              initial="hidden"
              animate="visible"
              className="inline-block"
            >
              {titleLine1.map((w) => (
                <span key={w} className="inline-block overflow-hidden pb-1 align-bottom">
                  <motion.span variants={word} className="inline-block">
                    {w}
                  </motion.span>
                </span>
              ))}
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              variants={container}
              initial="hidden"
              animate="visible"
              className="inline-block"
            >
              {titleLine2.map((w, i) => (
                <span key={w} className="mr-3 inline-block overflow-hidden pb-1 align-bottom last:mr-0">
                  <motion.span
                    variants={word}
                    className={`inline-block ${i === 2 ? "text-accent" : ""}`}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65, ease: EASE }}
          className="mt-7 max-w-md text-base text-muted md:text-lg"
        >
          APEX builds high-performance mechanical systems where every gram,
          every degree, and every millisecond is engineered on purpose — not
          by accident.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <MagneticButton
            href="#contact"
            onClick={(e) => scrollTo(e as React.MouseEvent<HTMLAnchorElement>, "#contact")}
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-white transition-transform"
          >
            <span>Start a Project</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-0.5">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </MagneticButton>
          <MagneticButton
            href="#work"
            onClick={(e) => scrollTo(e as React.MouseEvent<HTMLAnchorElement>, "#work")}
            className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3.5 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
          >
            <span>View Systems</span>
          </MagneticButton>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#work"
        data-cursor="hover"
        onClick={(e) => scrollTo(e, "#work")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="text-[10px] tracking-[0.25em] text-muted uppercase">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-border-strong">
          <motion.span
            className="absolute top-0 left-0 h-full w-full bg-accent"
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>

      {/* meta strip */}
      <div className="absolute right-6 bottom-8 z-10 hidden flex-col items-end gap-1 text-right text-[11px] text-muted md:right-10 md:flex">
        <div className="flex items-center gap-2">
          <span className="text-muted-2">Status</span>
          <span className="status-dot" />
          Active Build
        </div>
        <div className="flex items-center gap-2">
          <span className="text-muted-2">HQ</span> Turin / Detroit
        </div>
        <div className="flex items-center gap-2">
          <span className="text-muted-2">Est.</span> 2014
        </div>
      </div>
    </section>
  );
}
