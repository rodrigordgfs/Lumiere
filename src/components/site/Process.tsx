import { CalendarCheck, Stethoscope, Sparkles, HeartPulse } from "lucide-react";

const steps = [
  { icon: CalendarCheck, title: "Agendamento", text: "Reserve um horário com nossa central de atendimento." },
  { icon: Stethoscope, title: "Avaliação", text: "Diagnóstico completo com exames digitais de última geração." },
  { icon: Sparkles, title: "Procedimento", text: "Tratamento personalizado executado com precisão e conforto." },
  { icon: HeartPulse, title: "Acompanhamento", text: "Suporte contínuo para preservar e elevar seu resultado." },
];

export function Process() {
  return (
    <section id="processo" className="py-28 lg:py-36 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16 reveal">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-clinic-blue">
            Processo
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-light tracking-tight leading-[1.1] text-balance">
            Quatro etapas. Uma{" "}
            <span className="font-semibold italic">jornada impecável</span>.
          </h2>
        </div>

        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="hidden lg:block absolute top-7 left-[12%] right-[12%] h-px bg-gradient-to-r from-clinic-blue/0 via-clinic-blue/40 to-clinic-blue/0" />
          {steps.map((s, i) => (
            <div key={s.title} className="reveal relative" style={{ transitionDelay: `${i * 80}ms` }}>
              <div className="relative size-14 rounded-full bg-background border border-border flex items-center justify-center text-clinic-blue shadow-md">
                <s.icon className="size-5" strokeWidth={1.6} />
                <span className="absolute -top-2 -right-2 size-6 rounded-full bg-clinic-dark text-background text-[10px] font-bold flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-6 font-display font-semibold text-lg">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}