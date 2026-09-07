import Reveal from "@/components/ui/Reveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const STATS = [
  { target: 1847, suffix: "", label: "Peak Horsepower" },
  { target: 2, suffix: ".1s", label: "0–100 km/h" },
  { target: 12400, suffix: "+", label: "Validation Cycles" },
  { target: 99, suffix: ".8%", label: "Component Precision" },
];

export default function Stats() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-surface py-24">
      <div className="mesh-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-10 px-6 md:grid-cols-4 md:px-10">
        {STATS.map((s, i) => (
          <Reveal key={s.label} variant="up" delay={i * 0.08} className="text-center md:text-left">
            <div className="font-display text-4xl font-semibold sm:text-5xl">
              <AnimatedCounter target={s.target} suffix={s.suffix} />
            </div>
            <p className="mt-2 text-sm text-muted">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
