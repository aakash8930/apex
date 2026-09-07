"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";

export default function CTA() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sent");
  };

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-28 text-center md:py-40">
      <div className="mesh-bg pointer-events-none absolute inset-0" aria-hidden="true" />

      <Reveal variant="up">
        <p className="mb-5 flex items-center justify-center gap-2 text-xs tracking-[0.25em] text-muted uppercase">
          <span className="status-dot" /> Let&apos;s Build
        </p>
      </Reveal>
      <Reveal variant="up" delay={0.08}>
        <h2 className="mx-auto max-w-2xl text-4xl font-semibold sm:text-6xl">
          Ready to engineer
          <br />
          something extraordinary?
        </h2>
      </Reveal>
      <Reveal variant="up" delay={0.16}>
        <p className="mx-auto mt-6 max-w-md text-muted">
          Tell us about the system you&apos;re building. We reply within one
          business day.
        </p>
      </Reveal>

      <Reveal variant="up" delay={0.24} className="mx-auto mt-10 max-w-md">
        {status === "idle" ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              placeholder="you@company.com"
              className="glass w-full flex-1 rounded-full px-5 py-3.5 text-sm text-fg placeholder:text-muted-2 outline-none focus:border-accent"
            />
            <MagneticButton
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-medium whitespace-nowrap text-white"
            >
              <span>Request Access</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </MagneticButton>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm text-accent"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Request received — we&apos;ll be in touch.
          </motion.div>
        )}
        <p className="mt-4 text-xs text-muted-2">No spam. Unsubscribe anytime.</p>
      </Reveal>
    </section>
  );
}
