import Logo from "@/components/ui/Logo";

const COLUMNS = [
  {
    title: "Navigate",
    links: [
      { label: "Systems", href: "#work" },
      { label: "Capability", href: "#features" },
      { label: "Process", href: "#process" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "Partners", href: "#" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Instagram", href: "#" },
      { label: "X / Twitter", href: "#" },
      { label: "LinkedIn", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border px-6 py-16 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-12 md:flex-row">
        <Logo />
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-16">
          {COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <h4 className="text-xs tracking-[0.2em] text-muted-2 uppercase">{col.title}</h4>
              {col.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  data-cursor="hover"
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-2 border-t border-border pt-6 text-xs text-muted-2 sm:flex-row sm:justify-between">
        <span>© 2026 APEX Engineering. All rights reserved.</span>
        <span>Turin · Detroit</span>
      </div>
    </footer>
  );
}
