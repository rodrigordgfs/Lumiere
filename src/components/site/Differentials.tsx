import { Cpu, HeartHandshake, ShieldCheck, Sofa, GraduationCap, UserCheck, Sparkles } from "lucide-react";

const items = [
  { icon: Cpu, title: "Equipamentos modernos", text: "Scanner 3D, radiografia digital e CAD/CAM em laboratório próprio." },
  { icon: Sparkles, title: "Tecnologia avançada", text: "Planejamento digital de sorriso e simulação prévia de resultado." },
  { icon: HeartHandshake, title: "Atendimento premium", text: "Concierge clínico dedicado, do primeiro contato ao acompanhamento." },
  { icon: Sofa, title: "Ambiente confortável", text: "Espaço inspirado em hospitalidade hoteleira de alto padrão." },
  { icon: GraduationCap, title: "Profissionais especializados", text: "Equipe com pós-graduação e formação internacional." },
  { icon: UserCheck, title: "Atendimento personalizado", text: "Cada plano é desenhado para a sua história, anatomia e estilo." },
  { icon: ShieldCheck, title: "Segurança e higiene", text: "Protocolos de biossegurança certificados e auditados." },
];

export function Differentials() {
  return (
    <section className="py-28 lg:py-36 px-6 md:px-10 bg-clinic-dark text-background relative overflow-hidden">
      <div className="absolute inset-0 -z-0 opacity-30">
        <div className="absolute top-1/4 left-0 size-[28rem] bg-clinic-blue/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 size-[24rem] bg-clinic-mint/30 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-7xl mx-auto">
        <div className="max-w-2xl mb-16 reveal">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-clinic-mint">
            Por que Lumière
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-light tracking-tight leading-[1.1] text-balance">
            Diferenciais que você{" "}
            <span className="font-semibold italic">sente desde o primeiro passo</span>.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border/15 rounded-3xl overflow-hidden border border-border/15">
          {items.map((it) => (
            <div
              key={it.title}
              className="reveal group bg-clinic-dark p-8 hover:bg-clinic-dark/60 transition-colors"
            >
              <div className="size-11 rounded-2xl bg-background/5 border border-background/10 flex items-center justify-center text-clinic-mint group-hover:scale-110 transition-transform">
                <it.icon className="size-5" strokeWidth={1.6} />
              </div>
              <h3 className="mt-7 font-display font-semibold text-lg">{it.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-background/60">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}