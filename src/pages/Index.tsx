import { useEffect } from "react";
import { useReveal } from "@/hooks/useReveal";
import Header from "@/components/michigan/Header";
import Hero from "@/components/michigan/Hero";
import Stats from "@/components/michigan/Stats";
import About from "@/components/michigan/About";
import Courses from "@/components/michigan/Courses";
import Method from "@/components/michigan/Method";
import Services from "@/components/michigan/Services";
import Gallery from "@/components/michigan/Gallery";
import Testimonials from "@/components/michigan/Testimonials";
import Allies from "@/components/michigan/Allies";
import FAQ from "@/components/michigan/FAQ";
import CTA from "@/components/michigan/CTA";
import Footer from "@/components/michigan/Footer";
import BottomNav from "@/components/michigan/BottomNav";

const Index = () => {
  useReveal();

  useEffect(() => {
    document.title = "Michigan Languages Center — Academia de inglés en Maturín, Venezuela";
    const setMeta = (name: string, content: string) => {
      let m = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
      if (!m) {
        m = document.createElement("meta");
        m.name = name;
        document.head.appendChild(m);
      }
      m.content = content;
    };
    setMeta(
      "description",
      "Academia de inglés con más de 30 años de experiencia en Maturín, Venezuela. Cursos básico, intermedio y avanzado, presencial y online."
    );
  }, []);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Courses />
        <Method />
        <Services />
        <Gallery />
        <Testimonials />
        <Allies />
        <FAQ />
        <CTA />
      </main>
      <div className="hidden lg:block">
        <Footer />
      </div>
      <BottomNav />
    </div>
  );
};

export default Index;
