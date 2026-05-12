import {
  Sparkles,
  Smile,
  Activity,
  Gem,
  Layers,
  Wand2,
  Brush,
  Stethoscope,
  ArrowUpRight,
} from "lucide-react";

const items = [
  { icon: Activity, title: "Ortodontia Digital", text: "Alinhadores invisíveis e planejamento ortodôntico de alta precisão." },
  { icon: Gem, title: "Implantes Premium", text: "Cirurgia guiada por computador com osseointegração acelerada." },
  { icon: Sparkles, title: "Clareamento Dental", text: "Protocolos avançados para resultados naturais e duradouros." },
  { icon: Smile, title: "Estética Dental", text: "Design de sorriso digital sob medida para a sua identidade." },
  { icon: Layers, title: "Lentes & Facetas", text: "Restaurações ultrafinas em porcelana de altíssima translucidez." },
  { icon: Wand2, title: "Harmonização Facial", text: "Equilíbrio entre traços faciais e estética do sorriso." },
  { icon: Brush, title: "Limpeza Profissional", text: "Higienização avançada com tecnologia de ultrassom e jato." },
  { icon: Stethoscope, title: "Endodontia", text: "Tratamento de canal microscópico e indolor." },
];

export function Specialties() {
  return (
    <section id="especialidades" className="py-28 lg:py-36 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16 lg:mb-20 reveal">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-clinic-blue">
              Especialidades
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-light tracking-tight leading-[1.1] text-balance">
              Tratamentos avançados,{" "}
              <span className="font-semibold italic">resultados memoráveis</span>.
            </h2>
          </div>
          <p className="text-muted-foreground text-base sm:text-lg max-w-md">
            Dominamos as técnicas mais avançadas para entregar resultados que combinam
            biologia, função e estética absoluta.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((it, i) => (
            <div
              key={it.title}
              className="reveal group relative bg-background p-8 rounded-3xl border border-border hover:border-clinic-blue/40 hover:-translate-y-1 transition-all duration-500 overflow-hidden"
              style={{ transitionDelay: `${(i % 4) * 60}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-clinic-blue/0 to-clinic-mint/0 group-hover:from-clinic-blue/[0.04] group-hover:to-clinic-mint/[0.06] transition-colors" />
              <div className="relative">
                <div className="size-12 bg-clinic-blue/5 rounded-2xl flex items-center justify-center text-clinic-blue group-hover:bg-clinic-blue group-hover:text-primary-foreground transition-colors">
                  <it.icon className="size-5" strokeWidth={1.6} />
                </div>
                <h3 className="mt-7 text-lg font-display font-semibold">{it.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{it.text}</p>
                <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-clinic-blue opacity-0 group-hover:opacity-100 transition-opacity">
                  Saber mais <ArrowUpRight className="size-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}