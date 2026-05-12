import { ArrowRight, Sparkles, Star } from "lucide-react";
import heroImg from "@/assets/hero-dentist.jpg";

export function Hero() {
  return (
    <section id="top" className="relative pt-36 lg:pt-44 pb-24 lg:pb-32 px-6 md:px-10 overflow-hidden">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 size-[40rem] bg-clinic-blue/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-20 size-[32rem] bg-clinic-mint/15 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-14 lg:gap-12 items-center">
        <div className="lg:col-span-7 animate-reveal-up">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-clinic-blue/5 border border-clinic-blue/15 mb-7">
            <span className="size-1.5 bg-clinic-blue rounded-full animate-pulse" />
            <span className="text-[11px] font-bold text-clinic-blue uppercase tracking-[0.18em]">
              Referência em Odontologia Digital
            </span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-light leading-[1.02] mb-8 tracking-tight text-balance">
            Redefinindo a{" "}
            <span className="font-semibold italic bg-gradient-to-br from-clinic-blue to-clinic-mint bg-clip-text text-transparent">
              estética
            </span>{" "}
            do seu sorriso.
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-10 max-w-xl">
            Tecnologia de ponta aliada a um atendimento profundamente humanizado.
            Criamos experiências exclusivas para quem busca a perfeição.
          </p>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            <a
              href="#contato"
              className="group inline-flex items-center gap-2 bg-clinic-blue text-primary-foreground px-7 sm:px-8 py-4 rounded-full font-semibold hover:shadow-2xl hover:shadow-clinic-blue/30 hover:-translate-y-0.5 transition-all"
            >
              Comece sua transformação
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#sobre"
              className="inline-flex items-center gap-2 bg-background border border-border px-7 sm:px-8 py-4 rounded-full font-semibold hover:bg-clinic-soft transition-colors"
            >
              Conheça a clínica
            </a>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 sm:gap-8 pt-8 border-t border-border/70 max-w-lg">
            <Stat value="15k+" label="Pacientes" />
            <Stat value="25+" label="Especialistas" />
            <Stat value="4.9" label="Google Review" />
          </div>
        </div>

        <div className="lg:col-span-5 relative animate-reveal-up [animation-delay:200ms]">
          <div className="relative z-10">
            <div className="relative aspect-[4/5] w-full rounded-[2rem] overflow-hidden shadow-2xl shadow-clinic-dark/15 ring-1 ring-border">
              <img
                src={heroImg}
                alt="Dentista especialista da clínica Lumière"
                width={1024}
                height={1280}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-clinic-dark/20 via-transparent to-transparent" />
            </div>

            {/* Floating testimonial card */}
            <div className="absolute -bottom-6 -left-4 sm:-left-10 bg-background p-5 rounded-2xl shadow-2xl shadow-clinic-dark/10 border border-border max-w-[260px] animate-float-soft">
              <div className="flex gap-1 mb-2.5 text-clinic-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </div>
              <p className="text-xs leading-relaxed text-foreground/75 font-medium">
                "A tecnologia e o cuidado que encontrei aqui mudaram minha
                percepção sobre ir ao dentista."
              </p>
              <span className="text-[10px] uppercase tracking-[0.18em] text-clinic-blue font-bold mt-3 block">
                Mariana S. — Paciente
              </span>
            </div>

            {/* Floating tech badge */}
            <div className="hidden md:flex absolute -top-5 -right-4 bg-foreground text-background px-4 py-3 rounded-2xl items-center gap-2 shadow-xl">
              <Sparkles className="size-4 text-clinic-mint" />
              <span className="text-xs font-semibold tracking-wide">Scanner 3D Intraoral</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-2xl sm:text-3xl font-bold font-display tracking-tight">{value}</div>
      <div className="text-[11px] sm:text-xs text-muted-foreground uppercase tracking-[0.15em] mt-1">
        {label}
      </div>
    </div>
  );
}