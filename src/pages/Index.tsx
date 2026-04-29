import { Helmet } from "react-helmet-async";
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

const SITE_URL = "https://michigan-bloom-landing.lovable.app";
const TITLE =
  "Michigan Languages Center — Cursos de inglés en Maturín | +30 años";
const DESCRIPTION =
  "Academia de inglés en Maturín, Venezuela con más de 30 años de experiencia. Cursos básico, intermedio y avanzado, presencial y online vía WhatsApp. Certificación reconocida nacional e internacionalmente.";

const Index = () => {
  useReveal();

  return (
    <>
      <Helmet>
        <html lang="es-VE" />
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`${SITE_URL}/`} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={`${SITE_URL}/`} />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
      </Helmet>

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
    </>
  );
};

export default Index;
