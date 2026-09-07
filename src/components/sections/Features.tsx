import Reveal from "@/components/ui/Reveal";
import TiltCard from "@/components/ui/TiltCard";

const FEATURES = [
  {
    num: "01",
    title: "Real-Time Telemetry",
    text: "Every build streams thousands of data points per second — stress, thermal, torque — feeding a live digital twin.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </>
    ),
  },
  {
    num: "02",
    title: "Aerodynamic Intelligence",
    text: "CFD-simulated airflow refined across thousands of iterations before a single panel is machined.",
    icon: (
      <path
        d="M3 12h4l2-7 4 14 2-7h6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    num: "03",
    title: "Precision Assembly",
    text: "In-house CNC and additive lines hold tolerances of ±0.002mm across every load-bearing part.",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M9 9h6v6H9z" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  },
  {
    num: "04",
    title: "Power Delivery",
    text: "Torque management systems engineered to put every unit of power exactly where it's needed.",
    icon: (
      <path
        d="M13 2 3 14h7l-1 8 11-14h-8l1-6z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    ),
  },
  {
    num: "05",
    title: "Digital Twin Validation",
    text: "Every physical build is mirrored in simulation — 12,000+ validation cycles before production.",
    icon: (
      <>
        <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  },
  {
    num: "06",
    title: "Thermal Management",
    text: "Closed-loop cooling architecture keeps critical systems in their optimal performance band.",
    icon: (
      <>
        <path
          d="M12 21c4-4 8-7.5 8-12a8 8 0 1 0-16 0c0 4.5 4 8 8 12z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
  },
];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-6 py-28 md:px-10 md:py-40">
      <div className="mb-16 max-w-2xl">
        <Reveal variant="up">
          <p className="mb-5 flex items-center gap-2 text-xs tracking-[0.25em] text-muted uppercase">
            <span className="status-dot" /> Capability
          </p>
        </Reveal>
        <Reveal variant="up" delay={0.08}>
          <h2 className="text-4xl font-semibold sm:text-5xl">
            Built for the edge
            <br className="hidden sm:block" /> of what&apos;s possible.
          </h2>
        </Reveal>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <Reveal key={f.num} variant="up" delay={(i % 3) * 0.08}>
            <TiltCard className="h-full rounded-2xl border border-border bg-surface p-7 transition-colors hover:border-border-strong">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong text-accent">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    {f.icon}
                  </svg>
                </div>
                <span className="font-display text-xs text-muted-2">{f.num}</span>
              </div>
              <h3 className="mt-6 text-lg font-medium">{f.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{f.text}</p>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
