import Header from "@/components/Header";
import DossierRail from "@/components/DossierRail";
import HeroBento from "@/components/HeroBento";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-dvh bg-background text-foreground editorial-grid-bg overflow-x-clip pb-24 lg:pb-0">
      <Header />

      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14 flex flex-col lg:flex-row gap-10 xl:gap-14">
        {/* Sticky Editorial Dossier Rail (Desktop) */}
        <DossierRail />

        {/* Primary Editorial Canvas */}
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 min-w-0 flex flex-col gap-20 md:gap-24 outline-none"
        >
          <section id="main" className="scroll-mt-20 lg:scroll-mt-10">
            <HeroBento />
          </section>

          <section id="experience" className="scroll-mt-20 lg:scroll-mt-10">
            <Experience />
          </section>

          <section id="projects" className="scroll-mt-20 lg:scroll-mt-10">
            <Projects />
          </section>

          <section id="arsenal" className="scroll-mt-20 lg:scroll-mt-10">
            <Skills />
          </section>

          <section id="contact" className="scroll-mt-20 lg:scroll-mt-10">
            <Contact />
          </section>

          <Footer />
        </main>
      </div>
    </div>
  );
}
