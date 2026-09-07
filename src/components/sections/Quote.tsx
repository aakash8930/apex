import Reveal from "@/components/ui/Reveal";

export default function Quote() {
  return (
    <section className="border-y border-border bg-surface py-28 md:py-36">
      <Reveal variant="scale" className="mx-auto max-w-3xl px-6 text-center">
        <svg className="mx-auto mb-8" width="40" height="32" viewBox="0 0 40 32" fill="none">
          <path
            d="M0 32V18.5C0 8 6.5 1 17 0l1.5 5C11 6.5 7.5 11 7.5 17.5H17V32H0ZM22.5 32V18.5C22.5 8 29 1 39.5 0L41 5c-7.5 1.5-11 6-11 12.5h9.5V32h-17Z"
            fill="#ff2d3f"
          />
        </svg>
        <p className="font-display text-2xl leading-snug font-medium text-fg/90 sm:text-3xl">
          &ldquo;APEX doesn&apos;t design cars. They design the physics
          underneath them — then let the bodywork follow. It&apos;s the
          closest thing to a race team operating like a software
          company.&rdquo;
        </p>
        <div className="mt-9 flex items-center justify-center gap-3">
          <div className="h-11 w-11 rounded-full bg-gradient-to-br from-accent/40 to-surface-2" />
          <div className="text-left">
            <p className="text-sm font-medium">Marcus Webb</p>
            <p className="text-xs text-muted">Chief Engineer, Meridian Motorsport</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
