import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#especialidades", label: "Especialidades" },
  { href: "#sobre", label: "A Clínica" },
  { href: "#especialista", label: "Equipe" },
  { href: "#processo", label: "Processo" },
  { href: "#contato", label: "Contato" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/60"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="size-8 rounded-full bg-gradient-to-br from-clinic-blue to-clinic-mint shadow-lg shadow-clinic-blue/20 group-hover:scale-110 transition-transform" />
          <span className="font-display font-bold text-xl tracking-tight">LUMIÈRE</span>
        </a>

        <div className="hidden lg:flex items-center gap-10 text-sm font-medium tracking-wide text-foreground/70">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative hover:text-clinic-blue transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:bg-clinic-blue after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#contato"
            className="hidden sm:inline-flex items-center justify-center bg-foreground text-background px-5 py-3 rounded-full text-sm font-semibold hover:bg-clinic-blue transition-all duration-300 hover:shadow-lg hover:shadow-clinic-blue/30"
          >
            Agendar Consulta
          </a>
          <button
            aria-label="Abrir menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden size-11 rounded-full border border-border flex items-center justify-center bg-background/60"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-background/95 backdrop-blur-xl border-t border-border">
          <div className="px-6 py-6 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium border-b border-border/50 last:border-0"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contato"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center bg-foreground text-background px-5 py-3.5 rounded-full text-sm font-semibold"
            >
              Agendar Consulta
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}