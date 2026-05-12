import clinicImg from "@/assets/clinic-interior.jpg";

export function About() {
  return (
    <section id="sobre" className="py-28 lg:py-36 px-6 md:px-10 bg-clinic-soft/60">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-14 lg:gap-20 items-center">
        <div className="lg:col-span-6 order-2 lg:order-1 reveal">
          <div className="relative">
            <div className="aspect-[4/5] w-full rounded-[2rem] overflow-hidden ring-1 ring-border shadow-xl">
              <img
                src={clinicImg}
                alt="Interior moderno da Clínica Lumière"
                loading="lazy"
                width={1280}
                height={1280}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 sm:-right-8 bg-background border border-border rounded-2xl p-6 shadow-xl max-w-[260px]">
              <div className="text-4xl font-display font-bold text-clinic-blue">12+</div>
              <div className="text-xs uppercase tracking-[0.15em] text-muted-foreground mt-1">
                Anos transformando sorrisos
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2 reveal">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-clinic-blue">
            Sobre a Lumière
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-light tracking-tight leading-[1.1] text-balance">
            Onde a precisão clínica encontra a{" "}
            <span className="font-semibold italic">sensibilidade humana</span>.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Há mais de uma década projetando sorrisos sob medida. Combinamos um
            ambiente desenhado para o conforto absoluto com protocolos
            internacionais e uma equipe obsessivamente dedicada ao detalhe.
          </p>

          <div className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-8">
            <Pillar
              title="Missão"
              text="Elevar a experiência odontológica a um padrão de excelência inédito."
            />
            <Pillar
              title="Visão"
              text="Ser referência nacional em estética dental digital e integrativa."
            />
            <Pillar
              title="Valores"
              text="Confiança, transparência, ciência aplicada e cuidado humanizado."
            />
            <Pillar
              title="Atendimento"
              text="Cada protocolo é construído sob medida, do diagnóstico ao acompanhamento."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Pillar({ title, text }: { title: string; text: string }) {
  return (
    <div className="border-l-2 border-clinic-blue/40 pl-5">
      <h4 className="font-display font-semibold text-base mb-2">{title}</h4>
      <p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
    </div>
  );
}