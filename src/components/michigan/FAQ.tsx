import { useEffect } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "¿Cuánto dura cada curso?",
    a: "Nuestra formación se divide en tres etapas: Básico (30 lecciones), Avanzado I (25 lecciones) y Avanzado II (25 lecciones). La duración total depende del ritmo del estudiante y la modalidad elegida, pero en promedio cada nivel toma entre 3 y 4 meses.",
  },
  {
    q: "¿Qué modalidades ofrecen?",
    a: "Puedes estudiar de forma presencial en nuestra sede de Maturín o en cualquiera de nuestras sedes aliadas, y también de forma online a través de WhatsApp con clases en vivo y material multimedia.",
  },
  {
    q: "¿Qué niveles de inglés enseñan?",
    a: "Cubrimos desde nivel principiante (A1) hasta avanzado (C1), pasando por intermedio (B1–B2). Aplicamos una prueba de nivel gratuita para ubicarte exactamente donde necesitas comenzar.",
  },
  {
    q: "¿Entregan certificación al finalizar?",
    a: "Sí. Al completar cada nivel recibes un certificado emitido por Michigan Languages Center, reconocido por entes nacionales e internacionales. La institución cuenta con registro MPPE SE-16000001 y RIF J-31108877-6.",
  },
  {
    q: "¿Qué métodos de pago aceptan?",
    a: "Aceptamos pago en efectivo, transferencia bancaria, Pago Móvil, Zelle y otros métodos digitales. Coordinamos el plan de pago contigo por WhatsApp según el curso y la modalidad.",
  },
  {
    q: "¿Tienen política de reembolso?",
    a: "Sí. Si por alguna razón debes cancelar tu inscripción antes del inicio de clases, podemos gestionar la devolución según las condiciones acordadas. Una vez iniciado el curso evaluamos cada caso de forma personalizada.",
  },
  {
    q: "¿Qué requisitos necesito para inscribirme?",
    a: "Solo necesitas tu documento de identidad (cédula o pasaporte), una foto tipo carné y completar el formulario de inscripción. No se requiere conocimiento previo de inglés: nosotros te ubicamos en el nivel correcto.",
  },
  {
    q: "¿Hay cursos para niños y adolescentes?",
    a: "Sí. Contamos con programas adaptados por edad: niños, adolescentes y adultos, con metodologías y materiales diseñados específicamente para cada grupo.",
  },
];

export default function FAQ() {
  // SEO: FAQPage JSON-LD
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
    script.id = "faq-jsonld";
    document.head.appendChild(script);
    return () => {
      document.getElementById("faq-jsonld")?.remove();
    };
  }, []);

  return (
    <section
      id="faq"
      className="py-24 md:py-32 bg-gradient-to-b from-blush via-blush to-background dark:from-secondary dark:via-secondary dark:to-background relative overflow-hidden"
    >
      <div className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-coral/20 blur-3xl" />
      <div className="absolute -left-32 bottom-20 h-80 w-80 rounded-full bg-periwinkle/20 blur-3xl" />

      <div className="container relative">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-28">
            <div className="reveal section-label mb-5">Preguntas frecuentes</div>
            <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-extrabold text-navy dark:text-foreground leading-[1.05] tracking-tight">
              Resolvemos tus <span className="text-primary">dudas</span>
            </h2>
            <p className="reveal mt-6 text-lg text-muted-foreground leading-relaxed">
              Todo lo que necesitas saber sobre duración, modalidades, niveles,
              certificación y pagos. Si no encuentras tu respuesta, escríbenos por
              WhatsApp.
            </p>

            <a
              href="https://wa.me/34604065849"
              target="_blank"
              rel="noopener noreferrer"
              className="reveal mt-8 inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
            >
              <HelpCircle size={20} />
              ¿Otra pregunta? Escríbenos
            </a>
          </div>

          <div className="reveal">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="glass-card border-0 px-5 md:px-6 rounded-2xl overflow-hidden"
                >
                  <AccordionTrigger className="text-left text-base md:text-lg font-bold text-navy dark:text-foreground hover:no-underline py-5">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5 text-[15px]">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
