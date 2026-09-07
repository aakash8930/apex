"use client";

import { motion, type Variants } from "framer-motion";
import clsx from "clsx";

const EASE = [0.16, 1, 0.3, 1] as const;

const variantsMap: Record<string, Variants> = {
  up: {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.94 },
    visible: { opacity: 1, scale: 1 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
};

export default function Reveal({
  children,
  className,
  variant = "up",
  delay = 0,
  duration = 0.8,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "up" | "scale" | "fade";
  delay?: number;
  duration?: number;
  as?: "div" | "li" | "span";
}) {
  const Comp = motion[as];

  return (
    <Comp
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      variants={variantsMap[variant]}
      transition={{ duration, delay, ease: EASE }}
      className={clsx(className)}
    >
      {children}
    </Comp>
  );
}
