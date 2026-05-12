import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Specialties } from "@/components/site/Specialties";
import { Differentials } from "@/components/site/Differentials";
import { Specialist } from "@/components/site/Specialist";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Testimonials } from "@/components/site/Testimonials";
import { Gallery } from "@/components/site/Gallery";
import { Process } from "@/components/site/Process";
import { Faq } from "@/components/site/Faq";
import { CtaFinal } from "@/components/site/CtaFinal";
import { Footer } from "@/components/site/Footer";
import { SiteBackground } from "@/components/site/SiteBackground";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lumière Dental Studio — Odontologia Premium em São Paulo" },
      {
        name: "description",
        content:
          "Clínica odontológica premium em São Paulo. Estética dental, implantes digitais, ortodontia invisível e harmonização. Tecnologia de ponta com atendimento humanizado.",
      },
      { property: "og:title", content: "Lumière Dental Studio — Odontologia Premium" },
      {
        property: "og:description",
        content:
          "Tecnologia, ciência e sensibilidade humana para desenhar o seu melhor sorriso.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <div className="min-h-screen text-foreground relative">
      <SiteBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Specialties />
        <Differentials />
        <Specialist />
        <BeforeAfter />
        <Testimonials />
        <Gallery />
        <Process />
        <Faq />
        <CtaFinal />
      </main>
      <Footer />
    </div>
  );
}
