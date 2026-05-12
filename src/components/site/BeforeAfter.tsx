import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";
import beforeAfterImg from "@/assets/before-after.jpg";

export function BeforeAfter() {
  return (
    <section className="py-28 lg:py-36 px-6 md:px-10 bg-clinic-soft/60">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14 reveal">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-clinic-blue">
            Antes & Depois
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl font-light tracking-tight leading-[1.1] text-balance">
            A diferença está nos{" "}
            <span className="font-semibold italic">detalhes</span>.
          </h2>
          <p className="mt-5 text-muted-foreground">
            Arraste o controle para revelar a transformação de um caso real.
          </p>
        </div>

        <div className="reveal relative aspect-[16/10] w-full max-w-4xl mx-auto rounded-[2rem] overflow-hidden ring-1 ring-border shadow-2xl shadow-clinic-dark/15">
          <ReactCompareSlider
            className="size-full min-h-0 rounded-[2rem]"
            defaultPosition={50}
            onlyHandleDraggable={false}
            itemOne={
              <ReactCompareSliderImage
                src={beforeAfterImg}
                alt="Antes do tratamento"
                loading="lazy"
                className="object-cover"
                style={{ filter: "grayscale(1) brightness(0.92)" }}
              />
            }
            itemTwo={
              <ReactCompareSliderImage
                src={beforeAfterImg}
                alt="Resultado depois do tratamento"
                loading="lazy"
                className="object-cover"
              />
            }
          />
          <div className="pointer-events-none absolute top-4 left-4 z-10 bg-background/90 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.18em] font-bold">
            Antes
          </div>
          <div className="pointer-events-none absolute top-4 right-4 z-10 bg-clinic-blue text-primary-foreground px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.18em] font-bold">
            Depois
          </div>
        </div>
      </div>
    </section>
  );
}
