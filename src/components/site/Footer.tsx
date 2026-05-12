import { Instagram, Linkedin, Facebook, MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="px-6 md:px-10 pt-20 pb-10 border-t border-border">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 max-w-sm">
          <div className="flex items-center gap-2.5 mb-6">
            <span className="size-7 rounded-full bg-gradient-to-br from-clinic-blue to-clinic-mint" />
            <span className="font-display font-bold text-xl tracking-tight">LUMIÈRE</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Excelência em odontologia digital e estética avançada. Criando
            sorrisos que refletem sua verdadeira essência.
          </p>
          <div className="flex gap-3 mt-8">
            {[Instagram, Linkedin, Facebook].map((Ic, i) => (
              <a
                key={i}
                href="#"
                className="size-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-clinic-blue hover:text-primary-foreground hover:border-clinic-blue transition-colors"
              >
                <Ic className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h5 className="font-bold text-[11px] uppercase tracking-[0.22em] mb-5">Menu</h5>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><a href="#sobre" className="hover:text-clinic-blue">A Clínica</a></li>
            <li><a href="#especialidades" className="hover:text-clinic-blue">Especialidades</a></li>
            <li><a href="#especialista" className="hover:text-clinic-blue">Equipe</a></li>
            <li><a href="#processo" className="hover:text-clinic-blue">Processo</a></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h5 className="font-bold text-[11px] uppercase tracking-[0.22em] mb-5">Contato</h5>
          <ul className="space-y-4 text-sm text-muted-foreground">
            <li className="flex gap-3"><Phone className="size-4 mt-0.5 text-clinic-blue" /> +55 11 9999-0000</li>
            <li className="flex gap-3"><Mail className="size-4 mt-0.5 text-clinic-blue" /> contato@lumiere.dental</li>
            <li className="flex gap-3"><MapPin className="size-4 mt-0.5 text-clinic-blue" /> Av. Paulista, 1000 — São Paulo</li>
            <li className="flex gap-3"><Clock className="size-4 mt-0.5 text-clinic-blue" /> Seg a Sáb · 08h às 20h</li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h5 className="font-bold text-[11px] uppercase tracking-[0.22em] mb-5">Localização</h5>
          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border">
            <iframe
              title="Mapa da clínica"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-46.659%2C-23.566%2C-46.649%2C-23.560&layer=mapnik"
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-border flex flex-col sm:flex-row justify-between gap-3 text-[11px] text-muted-foreground uppercase tracking-[0.18em]">
        <span>© {new Date().getFullYear()} Lumière Dental Studio</span>
        <span>Desenhado com rigor e sensibilidade</span>
      </div>
    </footer>
  );
}