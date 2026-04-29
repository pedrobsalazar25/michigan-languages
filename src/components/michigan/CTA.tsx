import { MessageCircle, Mail, Phone } from "lucide-react";

export default function CTA() {
  return (
    <section id="contacto" className="py-24 md:py-32 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-burgundy" />
      <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-coral/40 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-burgundy/60 blur-3xl" />

      <div className="container relative">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.05] tracking-tight">
            Únete ahora a nuestra comunidad
          </h2>
          <p className="reveal mt-5 text-lg md:text-xl text-white/90 leading-relaxed">
            Invierte en tu educación y haz realidad tu propósito de hablar inglés con
            fluidez.
          </p>

          <div className="reveal mt-9 flex justify-center">
            <a
              href="https://wa.me/584249199660"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-white text-primary px-8 py-4 text-base md:text-lg font-bold shadow-deep hover:-translate-y-1 transition-all"
            >
              <MessageCircle size={22} />
              Escríbenos por WhatsApp
            </a>
          </div>

          <div className="reveal mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-white/90">
            <a href="tel:+584249199660" className="inline-flex items-center gap-2 hover:text-white">
              <Phone size={16} />
              <span className="font-medium">(+58) 424.919.96.60</span>
            </a>
            <span className="hidden sm:block h-1 w-1 rounded-full bg-white/40" />
            <a href="mailto:info@cursosmichigan.com" className="inline-flex items-center gap-2 hover:text-white">
              <Mail size={16} />
              <span className="font-medium">info@cursosmichigan.com</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
