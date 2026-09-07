const ITEMS = [
  "PRECISION",
  "0–100 KM/H IN 2.1S",
  "TELEMETRY",
  "1,847 HP",
  "AEROSPACE ALLOYS",
  "ZERO COMPROMISE",
];

export default function Marquee() {
  const track = [...ITEMS, ...ITEMS];

  return (
    <section className="relative overflow-hidden border-y border-border py-6">
      <div className="flex w-max animate-marquee items-center gap-10">
        {track.map((item, i) => (
          <div key={i} className="flex shrink-0 items-center gap-10">
            <span className="font-display text-sm tracking-[0.2em] text-muted whitespace-nowrap">
              {item}
            </span>
            <span className="text-accent">—</span>
          </div>
        ))}
      </div>
    </section>
  );
}
