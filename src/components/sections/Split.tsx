import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";

const SPECS = [
  { label: "Assembly Tolerance", value: "±0.002mm" },
  { label: "Material", value: "Ti-6Al-4V / Carbon" },
  { label: "Validation Cycles", value: "12,400+" },
];

const LIST = [
  { n: "01", text: "Full in-house CNC & additive manufacturing" },
  { n: "02", text: "Real-time telemetry & digital-twin simulation" },
  { n: "03", text: "Wind-tunnel & CFD-validated aero packages" },
];

export default function Split() {
  return (
    <section id="work" className="relative mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
      <div className="grid items-center gap-14 md:grid-cols-2 md:gap-16">
        <div className="order-2 md:order-1">
          <Reveal variant="up">
            <p className="mb-5 flex items-center gap-2 text-xs tracking-[0.25em] text-muted uppercase">
              <span className="status-dot" /> Who We Are
            </p>
          </Reveal>
          <Reveal variant="up" delay={0.08}>
            <h2 className="text-4xl font-semibold sm:text-5xl">
              Every component
              <br />
              has a reason to exist.
            </h2>
          </Reveal>
          <Reveal variant="up" delay={0.16}>
            <p className="mt-6 max-w-md text-muted">
              We&apos;re a small collective of engineers, machinists and
              designers obsessed with the mechanics of performance. No filler
              parts, no decoration — every surface on an APEX build is
              load-bearing, airflow-shaping, or heat-managing. Form is a
              byproduct of function pushed to its edge.
            </p>
          </Reveal>

          <ul className="mt-9 flex flex-col gap-4">
            {LIST.map((item, i) => (
              <Reveal key={item.n} as="li" variant="up" delay={0.2 + i * 0.06}>
                <div className="flex items-start gap-4 border-t border-border pt-4">
                  <span className="font-display text-xs text-accent">{item.n}</span>
                  <span className="text-sm text-fg/85">{item.text}</span>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal variant="up" delay={0.42} className="mt-10 inline-block">
            <MagneticButton
              href="#features"
              className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3.5 text-sm text-fg transition-colors hover:border-accent hover:text-accent"
            >
              Explore Capability
            </MagneticButton>
          </Reveal>
        </div>

        <div className="order-1 md:order-2">
          <Reveal variant="scale" duration={1}>
            <div className="group relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-border-strong">
              <video
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                muted
                loop
                autoPlay
                playsInline
                poster="/video/poster.jpg"
              >
                <source src="/video/hero-clip.mp4" type="video/mp4" />
              </video>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
              <span className="absolute top-5 left-5 h-8 w-8 border-t border-l border-accent/70" />
              <span className="absolute right-5 bottom-5 h-8 w-8 border-r border-b border-accent/70" />
            </div>
          </Reveal>

          <Reveal variant="up" delay={0.2} className="glass mt-4 rounded-2xl p-5">
            <div className="flex flex-col divide-y divide-border">
              {SPECS.map((spec) => (
                <div key={spec.label} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                  <span className="text-xs tracking-wide text-muted uppercase">{spec.label}</span>
                  <span className="font-display text-sm font-medium">{spec.value}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
