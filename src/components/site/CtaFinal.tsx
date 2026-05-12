import { ArrowRight } from "lucide-react";

export function CtaFinal() {
  return (
    <section id="contato" className="py-20 lg:py-24 px-6 md:px-10">
      <div className="max-w-7xl mx-auto bg-clinic-dark text-background rounded-[2.5rem] p-10 sm:p-16 lg:p-24 text-center overflow-hidden relative">
        <div className="absolute inset-0 opacity-60">
          <div className="absolute -top-32 -right-32 size-[40rem] bg-clinic-blue/30 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -left-32 size-[32rem] bg-clinic-mint/20 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 reveal">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-clinic-mint">
            Comece hoje
          </span>
          <h2 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.05] tracking-tight max-w-3xl mx-auto text-balance">
            O seu próximo capítulo de{" "}
            <span className="font-semibold italic">confiança</span> começa aqui.
          </h2>
          <p className="mt-6 text-background/60 text-lg max-w-2xl mx-auto">
            Estamos prontos para desenhar o seu melhor sorriso com a
            exclusividade que você merece.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/5511999990000"
              className="group inline-flex items-center gap-2 bg-background text-foreground px-8 py-4 rounded-full font-semibold hover:scale-[1.02] hover:shadow-2xl transition-all"
            >
              Reservar horário exclusivo
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+5511999990000"
              className="inline-flex items-center gap-2 border border-background/20 text-background px-8 py-4 rounded-full font-semibold hover:bg-background/10 transition-all"
            >
              Falar com a clínica
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}