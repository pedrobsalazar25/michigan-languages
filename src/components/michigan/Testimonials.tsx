import { Star, Quote } from "lucide-react";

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
];

export default function Testimonials() {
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

        <div className="grid md:grid-cols-2 gap-7 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <article key={i} className="reveal glass-card p-8 md:p-10 relative">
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
          ))}
        </div>
      </div>
    </section>
  );
}
