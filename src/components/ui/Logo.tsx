import clsx from "clsx";

export default function Logo({ className }: { className?: string }) {
  return (
    <span className={clsx("inline-flex items-center gap-2 font-display text-sm font-semibold tracking-[0.15em]", className)}>
      <svg viewBox="0 0 100 100" width="20" height="20" aria-hidden="true">
        <polygon points="50,8 92,88 8,88" fill="#ff2d3f" />
      </svg>
      APEX
    </span>
  );
}
