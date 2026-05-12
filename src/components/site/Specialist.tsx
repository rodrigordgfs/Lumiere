import { Award, BookOpen, Globe } from "lucide-react";
import specialistImg from "@/assets/specialist.jpg";

export function Specialist() {
  return (
    <section id="especialista" className="py-28 lg:py-36 px-6 md:px-10">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-14 lg:gap-20 items-center">
        <div className="lg:col-span-5 reveal">
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden ring-1 ring-border shadow-2xl shadow-clinic-dark/10">
            <img
              src={specialistImg}
              alt="Dr. Henrique Vasconcellos — Diretor clínico"
              loading="lazy"
              width={1024}
              height={1280}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-5 left-5 right-5 bg-background/95 backdrop-blur-md rounded-2xl p-5 border border-border">
              <div className="text-[10px] uppercase tracking-[0.2em] text-clinic-blue font-bold">
                Diretor Clínico
              </div>
              <div className="font-display font-semibold text-lg mt-1">
                Dr. Henrique Vasconcellos
              </div>
              <div className="text-xs text-muted-foreground">CRO-SP 00.000 · Implantodontia & Estética</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 reveal">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-clinic-blue">
            Quem cuida de você
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-light tracking-tight leading-[1.1] text-balance">
            Uma carreira dedicada a{" "}
            <span className="font-semibold italic">desenhar sorrisos</span>.
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Mais de 15 anos de experiência clínica, formação internacional e
            uma obsessão saudável por resultados naturais e duradouros.
          </p>

          <div className="mt-10 grid sm:grid-cols-3 gap-4">
            <Credential icon={GraduationLike} label="USP" sub="Mestrado em Estética Dental" />
            <Credential icon={Award} label="NYU" sub="Especialização em Implantes" />
            <Credential icon={Globe} label="ICOI" sub="Membro Internacional" />
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#contato"
              className="inline-flex items-center justify-center bg-clinic-blue text-primary-foreground px-7 py-3.5 rounded-full text-sm font-semibold hover:shadow-xl hover:shadow-clinic-blue/30 transition-all"
            >
              Marcar avaliação com o Dr. Henrique
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function GraduationLike(props: { className?: string; strokeWidth?: number }) {
  return <BookOpen {...props} />;
}

function Credential({
  icon: Icon,
  label,
  sub,
}: {
  icon: React.ElementType;
  label: string;
  sub: string;
}) {
  return (
    <div className="bg-clinic-soft/70 border border-border rounded-2xl p-5">
      <Icon className="size-5 text-clinic-blue" strokeWidth={1.6} />
      <div className="mt-3 font-display font-semibold">{label}</div>
      <div className="text-xs text-muted-foreground mt-0.5 leading-snug">{sub}</div>
    </div>
  );
}