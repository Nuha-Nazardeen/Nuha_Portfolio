import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PinkGradientBackdrop from "@/components/PinkGradientBackdrop";
import { useReveal } from "@/hooks/useReveal";

const Index = () => {
  useReveal();
  return (
    <div className="relative min-h-screen flex flex-col">
      <PinkGradientBackdrop />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <div className="hairline" />
        <About />
        <div className="hairline" />
        <Skills />
        <div className="hairline" />
        <Projects />
        <div className="hairline" />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
