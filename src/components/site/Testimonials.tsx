import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Mariana Soares",
    role: "Paciente · Lentes de Contato",
    text: "Cada detalhe foi pensado. Saí da Lumière com um sorriso que parece sempre ter sido meu. Fui acolhida como se estivesse em casa.",
  },
  {
    name: "Rafael Andrade",
    role: "Paciente · Implantes",
    text: "Profissionalismo absurdo. A cirurgia guiada me devolveu a função e a confiança. Recomendo de olhos fechados.",
  },
  {
    name: "Patrícia Lemos",
    role: "Paciente · Ortodontia Invisível",
    text: "Acompanhamento impecável durante todo o tratamento. O resultado foi melhor do que eu imaginava ser possível.",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const total = testimonials.length;
  const t = testimonials[i];

  return (
    <section className="py-28 lg:py-36 px-6 md:px-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 reveal">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-clinic-blue">
              Depoimentos
            </span>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl font-light tracking-tight leading-[1.1] text-balance">
              Histórias de{" "}
              <span className="font-semibold italic">confiança</span>.
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              aria-label="Anterior"
              onClick={() => setI((p) => (p - 1 + total) % total)}
              className="size-12 rounded-full border border-border flex items-center justify-center hover:bg-clinic-soft transition"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              aria-label="Próximo"
              onClick={() => setI((p) => (p + 1) % total)}
              className="size-12 rounded-full bg-foreground text-background flex items-center justify-center hover:bg-clinic-blue transition"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>

        <div className="reveal relative bg-clinic-soft/70 border border-border rounded-[2rem] p-10 sm:p-14">
          <Quote className="absolute top-8 right-8 size-20 text-clinic-blue/10" strokeWidth={1.2} />
          <div className="flex gap-1 text-clinic-gold mb-6">
            {Array.from({ length: 5 }).map((_, n) => (
              <Star key={n} className="size-4 fill-current" />
            ))}
          </div>
          <p className="font-display text-2xl sm:text-3xl font-light leading-snug text-balance">
            "{t.text}"
          </p>
          <div className="mt-8 flex items-center gap-4">
            <div className="size-12 rounded-full bg-gradient-to-br from-clinic-blue to-clinic-mint" />
            <div>
              <div className="font-semibold">{t.name}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-[0.15em] mt-0.5">
                {t.role}
              </div>
            </div>
            <div className="ml-auto text-xs font-mono text-muted-foreground">
              {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}