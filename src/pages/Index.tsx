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
    document.title =
      "Michigan Languages Center — Cursos de inglés en Maturín | +30 años";

    const upsertMeta = (
      selector: string,
      attrs: Record<string, string>,
    ) => {
      let m = document.head.querySelector(selector) as HTMLMetaElement | null;
      if (!m) {
        m = document.createElement("meta");
        document.head.appendChild(m);
      }
      Object.entries(attrs).forEach(([k, v]) => m!.setAttribute(k, v));
    };

    const description =
      "Academia de inglés en Maturín, Venezuela con más de 30 años de experiencia. Cursos básico, intermedio y avanzado, presencial y online vía WhatsApp. Certificación reconocida nacional e internacionalmente.";

    upsertMeta('meta[name="description"]', { name: "description", content: description });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: document.title });
    upsertMeta('meta[property="og:description"]', { property: "og:description", content: description });
    upsertMeta('meta[name="twitter:title"]', { name: "twitter:title", content: document.title });
    upsertMeta('meta[name="twitter:description"]', { name: "twitter:description", content: description });

    // Canonical
    let canonical = document.head.querySelector(
      'link[rel="canonical"]',
    ) as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.origin + window.location.pathname;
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
