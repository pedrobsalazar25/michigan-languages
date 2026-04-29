import { BookOpen, Users, ArrowRight } from "lucide-react";
import c1 from "@/assets/michigan/curso-michigan-1.jpg";
import c2 from "@/assets/michigan/curso-michigan-3.jpg";
import c3 from "@/assets/michigan/curso-michigan-2.jpg";

const courses = [
  {
    img: c1,
    badge: "Principiante",
    badgeBg: "bg-coral",
    title: "Curso de inglés Level 1",
    lessons: "30 lecciones",
    mode: "Grupal / Individual",
    price: "$650,00",
  },
  {
    img: c2,
    badge: "Intermedio",
    badgeBg: "bg-navy",
    title: "Curso de inglés Avanzado I",
    lessons: "25 lecciones",
    mode: "Grupal / Individual",
    price: "$560,00",
  },
  {
    img: c3,
    badge: "Avanzado",
    badgeBg: "bg-burgundy",
    title: "Curso de inglés Avanzado II",
    lessons: "25 lecciones",
    mode: "Grupal / Individual",
    price: "$560,00",
  },
];

export default function Courses() {
  return (
    <section id="cursos" className="py-24 md:py-32 bg-blush dark:bg-secondary relative overflow-hidden">
      <div className="absolute top-1/3 -right-40 h-96 w-96 rounded-full bg-light-rose/40 blur-3xl" />

      <div className="container relative">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="reveal section-label mb-5">Niveles</div>
          <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-extrabold text-navy dark:text-foreground leading-[1.08] tracking-tight">
            Cursos diseñados para cada etapa de tu aprendizaje
          </h2>
          <p className="reveal mt-5 text-lg text-muted-foreground">
            Desde principiante hasta avanzado, nuestro plan de estudios te lleva paso
            a paso hacia la fluidez.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {courses.map((c, i) => (
            <article key={i} className="reveal glass-card overflow-hidden flex flex-col">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={c.img}
                  alt={c.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
                <span
                  className={`absolute top-4 left-4 ${c.badgeBg} text-white text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg`}
                >
                  {c.badge}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-navy dark:text-foreground leading-snug">
                  {c.title}
                </h3>

                <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen size={16} className="text-dusty-purple" />
                    {c.lessons}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users size={16} className="text-dusty-purple" />
                    {c.mode}
                  </span>
                </div>

                <div className="mt-6 pt-5 border-t border-border flex items-center justify-between">
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-widest">
                      Inversión
                    </div>
                    <div className="text-2xl font-extrabold text-primary">{c.price}</div>
                  </div>
                  <a
                    href="#contacto"
                    className="group inline-flex items-center gap-1.5 rounded-full bg-navy text-white px-4 py-2.5 text-sm font-semibold hover:bg-primary transition-all"
                  >
                    Matricularse
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
