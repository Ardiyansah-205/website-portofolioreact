import { useReducedMotion } from "framer-motion";
import { ThemeProvider } from "./components/ui/ThemeProvider";
import AmbientMotion from "./components/ui/AmbientMotion";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Education from "./components/sections/Education";
import Certifications from "./components/sections/Certifications";
import FAQ from "./components/sections/FAQ";
import FinalCTA from "./components/sections/FinalCTA";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";

function App() {
  const reduceMotion = useReducedMotion();

  return (
    <ThemeProvider>
      <div className="relative isolate min-h-screen">
        <AmbientMotion paused={reduceMotion} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:inline-flex focus:min-h-11 focus:items-center focus:border focus:border-ink focus:bg-paper focus:px-4 focus:text-sm focus:text-ink"
        >
          Lewati ke konten
        </a>
        <Navbar />
        <main id="main" className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Certifications />
          <FAQ />
          <FinalCTA />
          <Contact />
        </main>
        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
