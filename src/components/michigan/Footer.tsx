import { Instagram, Youtube, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import logoWhite from "@/assets/michigan/logo-white.png";
import logoWhiteWebp from "@/assets/michigan/logo-white.webp";

const navLinks = [
  { href: "/#nosotros", label: "Nosotros", internal: false },
  { href: "/cursos", label: "Cursos", internal: true },
  { href: "/cursos/level-1", label: "Curso Level 1", internal: true },
  { href: "/cursos/avanzado-i", label: "Avanzado I", internal: true },
  { href: "/cursos/avanzado-ii", label: "Avanzado II", internal: true },
  { href: "/#metodo", label: "Método", internal: false },
  { href: "/#sedes", label: "Sedes", internal: false },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white relative overflow-hidden">
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-burgundy/30 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-dusty-purple/30 blur-3xl" />

      <div className="container relative pt-20 pb-10">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <picture>
              <source srcSet={logoWhiteWebp} type="image/webp" />
              <img src={logoWhite} alt="Michigan Languages Center" className="h-12 w-auto mb-5" loading="lazy" decoding="async" />
            </picture>
            <p className="text-white/70 leading-relaxed text-sm max-w-sm">
              Somos la institución líder en enseñanza del idioma inglés en Monagas. Más
              de 30 años formando profesionales con excelencia.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://www.instagram.com/michigancursos"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 border border-white/15 hover:bg-primary hover:border-primary transition-all"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.youtube.com/@michigancursos"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 border border-white/15 hover:bg-primary hover:border-primary transition-all"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-coral mb-5">
              Navegación
            </h4>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.href}>
                  {l.internal ? (
                    <Link
                      to={l.href}
                      className="text-white/80 hover:text-white hover:translate-x-1 inline-block transition-all"
                    >
                      {l.label}
                    </Link>
                  ) : (
                    <a
                      href={l.href}
                      className="text-white/80 hover:text-white hover:translate-x-1 inline-block transition-all"
                    >
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-coral mb-5">
              Contacto
            </h4>
            <ul className="space-y-4 text-sm text-white/80">
              <li className="flex gap-3">
                <MapPin size={18} className="text-coral shrink-0 mt-0.5" />
                <span>Avenida Bolívar, Edificio Manninno, Maturín, Monagas, Venezuela</span>
              </li>
              <li>
                <a href="tel:+584249199660" className="flex gap-3 hover:text-white">
                  <Phone size={18} className="text-coral shrink-0 mt-0.5" />
                  <span>(+58) 424.919.96.60</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@cursosmichigan.com" className="flex gap-3 hover:text-white">
                  <Mail size={18} className="text-coral shrink-0 mt-0.5" />
                  <span>info@cursosmichigan.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 text-center text-xs text-white/60">
          © 2026 Michigan Languages Center. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
