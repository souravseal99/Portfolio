import Terminal from "@/components/Terminal";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-dvh bg-background text-slate-300 overflow-x-clip pb-20 lg:pb-0">
      {/* Subtle Ambient Radial Lighting */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
        <div className="absolute top-[-15%] left-[20%] w-[50%] h-[50%] bg-cyan-900/10 blur-[180px] rounded-full" />
        <div className="absolute top-[40%] right-[-10%] w-[40%] h-[40%] bg-indigo-900/10 blur-[180px] rounded-full" />
      </div>

      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-16 flex flex-col gap-20 md:gap-28 outline-none"
      >
        {/* Section 1: Hero & Terminal (~/terminal) */}
        <section id="main" className="scroll-mt-20">
          <Terminal />
        </section>

        {/* Section 2: Career & Leadership (career.log) */}
        <section id="experience" className="scroll-mt-20">
          <Experience />
        </section>

        {/* Section 3: Flagship & Projects (projects.ide) */}
        <section id="projects" className="scroll-mt-20">
          <Projects />
        </section>

        {/* Section 4: Skills Matrix (tech_arsenal.json) */}
        <section id="arsenal" className="scroll-mt-20">
          <Skills />
        </section>

        {/* Section 5: Direct Channels & Connect (connect.sh) */}
        <section id="contact" className="scroll-mt-20">
          <Contact />
        </section>
      </main>

      <Footer />
    </div>
  );
}
