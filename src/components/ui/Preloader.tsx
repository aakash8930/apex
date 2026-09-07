"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const start = performance.now();
    const duration = 1600;

    let rafId: number;
    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          document.body.style.overflow = "";
        }, 250);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center gap-6 bg-bg"
          exit={{ opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="text-accent"
          >
            <svg viewBox="0 0 100 100" width="48" height="48">
              <polygon
                points="50,8 92,88 8,88"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
              />
            </svg>
          </motion.div>
          <div className="h-px w-40 overflow-hidden bg-border-strong">
            <motion.span
              className="block h-full bg-accent"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-display text-xs tracking-[0.3em] text-muted">
            {progress}%
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
