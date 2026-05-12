import { useState } from "react";
import { X } from "lucide-react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/clinic-interior.jpg";

const photos = [
  { src: g1, alt: "Recepção da clínica", span: "lg:col-span-2 lg:row-span-2" },
  { src: g2, alt: "Sala de tratamento", span: "" },
  { src: g3, alt: "Lounge de espera", span: "" },
  { src: g4, alt: "Consultório principal", span: "lg:col-span-2" },
];

export function Gallery() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="py-28 lg:py-36 px-6 md:px-10 bg-clinic-soft/60">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-14 reveal">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-clinic-blue">
            Estrutura
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-light tracking-tight leading-[1.1] text-balance">
            Um ambiente projetado para o seu{" "}
            <span className="font-semibold italic">bem-estar</span>.
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[200px] sm:auto-rows-[260px] gap-4 reveal">
          {photos.map((p, idx) => (
            <button
              key={idx}
              onClick={() => setActive(p.src)}
              className={`relative overflow-hidden rounded-2xl group ring-1 ring-border ${p.span}`}
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-clinic-dark/0 group-hover:bg-clinic-dark/20 transition-colors" />
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[100] bg-clinic-dark/90 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in"
          onClick={() => setActive(null)}
        >
          <button
            aria-label="Fechar"
            className="absolute top-6 right-6 size-12 rounded-full bg-background/10 text-background flex items-center justify-center hover:bg-background/20"
          >
            <X className="size-5" />
          </button>
          <img
            src={active}
            alt=""
            className="max-w-full max-h-full rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}