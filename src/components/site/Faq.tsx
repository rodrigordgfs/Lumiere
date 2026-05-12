import { useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  { q: "Como funciona a primeira consulta?", a: "Realizamos uma avaliação clínica completa com exames digitais e apresentamos um plano de tratamento personalizado, sem compromisso." },
  { q: "A clínica atende convênios?", a: "Trabalhamos com reembolso e oferecemos planos de pagamento facilitados em até 12x sem juros." },
  { q: "Quanto tempo dura um tratamento de lentes de contato?", a: "Em média, de 15 a 30 dias entre planejamento, preparo e instalação. Cada caso recebe um cronograma exclusivo." },
  { q: "Vocês atendem pacientes com fobia odontológica?", a: "Sim. Oferecemos sedação consciente e protocolos especiais de conforto para uma experiência tranquila." },
  { q: "Quais formas de pagamento são aceitas?", a: "PIX, transferências, cartões de crédito e parcelamentos próprios sob avaliação." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-28 lg:py-36 px-6 md:px-10 bg-clinic-soft/60">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14 reveal">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-clinic-blue">
            Dúvidas Frequentes
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-light tracking-tight leading-[1.1] text-balance">
            Tudo o que você precisa{" "}
            <span className="font-semibold italic">saber</span>.
          </h2>
        </div>

        <div className="space-y-3 reveal">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={`bg-background border rounded-2xl overflow-hidden transition-all ${
                  isOpen ? "border-clinic-blue/40 shadow-lg shadow-clinic-blue/5" : "border-border"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-6 px-6 sm:px-8 py-6 text-left"
                >
                  <span className="font-display font-semibold text-base sm:text-lg">{f.q}</span>
                  <Plus
                    className={`size-5 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-45 text-clinic-blue" : "text-muted-foreground"
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-500 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 sm:px-8 pb-6 text-muted-foreground leading-relaxed">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}