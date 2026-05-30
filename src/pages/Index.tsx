import { Helmet } from "react-helmet-async";
import { lazy, Suspense } from "react";
import { useReveal } from "@/hooks/useReveal";
import Header from "@/components/michigan/Header";
import Hero from "@/components/michigan/Hero";
import Stats from "@/components/michigan/Stats";
import About from "@/components/michigan/About";
import Courses from "@/components/michigan/Courses";
import BottomNav from "@/components/michigan/BottomNav";
import TawkChat from "@/components/michigan/TawkChat";

// Below-the-fold sections — code-split to shrink initial JS on mobile.
const Method = lazy(() => import("@/components/michigan/Method"));
const Services = lazy(() => import("@/components/michigan/Services"));
const Gallery = lazy(() => import("@/components/michigan/Gallery"));
const Testimonials = lazy(() => import("@/components/michigan/Testimonials"));
const Allies = lazy(() => import("@/components/michigan/Allies"));
const FAQ = lazy(() => import("@/components/michigan/FAQ"));
const CTA = lazy(() => import("@/components/michigan/CTA"));
const Footer = lazy(() => import("@/components/michigan/Footer"));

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
          <Suspense fallback={null}>
            <Method />
            <Services />
            <Gallery />
            <Testimonials />
            <Allies />
            <FAQ />
            <CTA />
          </Suspense>
        </main>
        <div className="hidden lg:block">
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </div>
        <BottomNav />
        <TawkChat />
      </div>
    </>
  );
};

export default Index;
