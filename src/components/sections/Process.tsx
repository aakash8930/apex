"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "@/components/ui/Reveal";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    n: "01",
    title: "Simulate",
    text: "Digital-twin modeling and CFD analysis explore thousands of configurations before any material is cut.",
  },
  {
    n: "02",
    title: "Machine",
    text: "In-house 5-axis CNC and additive manufacturing turn validated geometry into aerospace-grade hardware.",
  },
  {
    n: "03",
    title: "Validate",
    text: "Every assembly runs through instrumented stress, thermal and dynamic load testing before approval.",
  },
  {
    n: "04",
    title: "Deploy",
    text: "Final integration, telemetry calibration, and handover — with full lifecycle data on record.",
  },
];

export default function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "bottom 70%",
            scrub: true,
          },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
      <div className="mb-16 max-w-2xl">
        <Reveal variant="up">
          <p className="mb-5 flex items-center gap-2 text-xs tracking-[0.25em] text-muted uppercase">
            <span className="status-dot" /> Process
          </p>
        </Reveal>
        <Reveal variant="up" delay={0.08}>
          <h2 className="text-4xl font-semibold sm:text-5xl">
            From concept to
            <br className="hidden sm:block" /> the final millimeter.
          </h2>
        </Reveal>
      </div>

      <div ref={containerRef} className="relative pl-12 md:pl-16">
        <div className="absolute top-1 left-[15px] h-[calc(100%-8px)] w-px bg-border md:left-[19px]" />
        <div
          ref={lineRef}
          className="absolute top-1 left-[15px] h-[calc(100%-8px)] w-px origin-top bg-accent md:left-[19px]"
        />

        <div className="flex flex-col gap-16 md:gap-20">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} variant="up" delay={i * 0.05} className="relative">
              <span className="absolute top-0.5 -left-12 flex h-8 w-8 items-center justify-center rounded-full border border-border-strong bg-bg font-display text-xs text-accent md:-left-16 md:h-10 md:w-10">
                {step.n}
              </span>
              <h3 className="text-2xl font-medium md:text-3xl">{step.title}</h3>
              <p className="mt-3 max-w-lg text-sm text-muted md:text-base">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
