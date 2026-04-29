import { useEffect, useRef, useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote:
      "Estudié en Michigan durante un año a distancia y fueron las mejores lecciones. Aprendí muchísimo, los profesores son excelentes, pacientes y puntuales.",
    name: "Gendy Ghazi",
    role: "Estudiante de inglés",
    initials: "GG",
    color: "from-coral to-burgundy",
  },
  {
    quote:
      "Realicé todos los cursos que Michigan Language Center ofrece y puedo decir con toda sinceridad que me ha encantado. Su método es bastante cómodo para aprender inglés y perfeccionarlo.",
    name: "José García",
    role: "Estudiante avanzado",
    initials: "JG",
    color: "from-dusty-purple to-navy",
  },
  {
    quote:
      "El laboratorio multimedia y las clases personalizadas marcaron la diferencia. Hoy uso el inglés con total seguridad en mi trabajo.",
    name: "María Rodríguez",
    role: "Profesional bilingüe",
    initials: "MR",
    color: "from-navy to-burgundy",
  },
  {
    quote:
      "Más de 30 años de experiencia se notan: una metodología clara, profesores comprometidos y un ambiente que motiva a seguir aprendiendo.",
    name: "Luis Fernández",
    role: "Estudiante intermedio",
    initials: "LF",
    color: "from-burgundy to-coral",
  },
];

const AUTOPLAY_MS = 5000;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = testimonials.length;
  const trackRef = useRef<HTMLDivElement>(null);

  // Responsive: 1 slide on mobile, 2 on md+
  const [perView, setPerView] = useState(2);
  useEffect(() => {
    const update = () => setPerView(window.innerWidth >= 768 ? 2 : 1);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const maxIndex = Math.max(0, total - perView);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, maxIndex]);

  // Clamp index when perView changes
  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  const go = (i: number) => setIndex(Math.max(0, Math.min(i, maxIndex)));
  const prev = () => go(index === 0 ? maxIndex : index - 1);
  const next = () => go(index >= maxIndex ? 0 : index + 1);

  const slideBasis = perView === 2 ? "50%" : "100%";
  const translate = `translateX(-${index * (100 / perView)}%)`;

  return (
    <section className="py-24 md:py-32 bg-blush dark:bg-secondary relative overflow-hidden">
      <div className="absolute top-20 right-20 h-72 w-72 rounded-full bg-light-rose/50 blur-3xl" />

      <div className="container relative">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <div className="reveal section-label mb-5">Testimonios</div>
          <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-extrabold text-navy dark:text-foreground leading-[1.08] tracking-tight">
            Lo que dicen nuestros estudiantes
          </h2>
          <div className="reveal mt-5 inline-flex items-center gap-1.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} size={22} className="fill-primary text-primary" />
            ))}
          </div>
          <p className="reveal mt-3 text-muted-foreground">
            <span className="font-semibold text-navy dark:text-foreground">4.7 sobre 5</span> en
            Google — basado en 35 reseñas
          </p>
        </div>

        <div
          className="relative max-w-5xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          aria-roledescription="carousel"
          aria-label="Testimonios de estudiantes"
        >
          <div className="overflow-hidden">
            <div
              ref={trackRef}
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: translate }}
            >
              {testimonials.map((t, i) => (
                <div
                  key={i}
                  className="shrink-0 px-3"
                  style={{ flexBasis: slideBasis, maxWidth: slideBasis }}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} de ${total}`}
                >
                  <article className="glass-card p-8 md:p-10 relative h-full">
                    <Quote className="absolute top-6 right-6 text-primary/15" size={56} />

                    <div className="flex items-center gap-1 mb-5">
                      {[0, 1, 2, 3, 4].map((s) => (
                        <Star key={s} size={16} className="fill-primary text-primary" />
                      ))}
                    </div>

                    <p className="text-lg text-navy dark:text-foreground leading-relaxed font-medium">
                      "{t.quote}"
                    </p>

                    <div className="mt-7 pt-6 border-t border-border flex items-center gap-4">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${t.color} text-white font-bold shadow-card`}
                      >
                        {t.initials}
                      </div>
                      <div>
                        <div className="font-bold text-navy dark:text-foreground">{t.name}</div>
                        <div className="text-sm text-muted-foreground">{t.role}</div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Anterior"
              className="h-11 w-11 rounded-full bg-white dark:bg-card border border-border text-navy dark:text-foreground hover:bg-primary hover:text-white hover:border-primary transition-all shadow-card flex items-center justify-center"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Ir al slide ${i + 1}`}
                  aria-current={i === index}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? "w-8 bg-primary" : "w-2 bg-navy/25 dark:bg-foreground/30 hover:bg-navy/50"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Siguiente"
              className="h-11 w-11 rounded-full bg-white dark:bg-card border border-border text-navy dark:text-foreground hover:bg-primary hover:text-white hover:border-primary transition-all shadow-card flex items-center justify-center"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
