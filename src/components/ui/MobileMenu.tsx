"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useAnchorScroll } from "@/lib/useAnchorScroll";

const LINKS = [
  { href: "#work", label: "Systems" },
  { href: "#features", label: "Capability" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export default function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const scrollTo = useAnchorScroll();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9990] flex flex-col justify-center gap-2 bg-bg px-8 md:hidden"
        >
          {LINKS.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              data-cursor="hover"
              onClick={(e) => {
                scrollTo(e, link.href);
                onClose();
              }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl font-medium text-fg/90 transition-colors hover:text-accent"
            >
              {link.label}
            </motion.a>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
