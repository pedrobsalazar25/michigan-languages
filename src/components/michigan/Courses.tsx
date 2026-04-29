import { useEffect, useState } from "react";
import { BookOpen, Users, ArrowRight, Clock, CalendarDays, GraduationCap, CheckCircle2, MessageCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import c1 from "@/assets/michigan/curso-michigan-1.jpg";
import c2 from "@/assets/michigan/curso-michigan-3.jpg";
import c3 from "@/assets/michigan/curso-michigan-2.jpg";

type Course = {
  img: string;
  badge: string;
  badgeBg: string;
  title: string;
  lessons: string;
  mode: string;
  price: string;
  level: string;
  duration: string;
  schedules: string[];
  requirements: string[];
  includes: string[];
  description: string;
};

const courses: Course[] = [
  {
    img: c1,
    badge: "Principiante",
    badgeBg: "bg-coral",
    title: "Curso de inglés Level 1",
    lessons: "30 lecciones",
    mode: "Grupal / Individual",
    price: "$650,00",
    level: "A1 — Principiante (MCER)",
    duration: "30 lecciones · 4 meses aprox.",
    schedules: [
      "Lun, Mié y Vie · 8:00 AM – 10:00 AM",
      "Mar y Jue · 4:00 PM – 6:30 PM",
      "Sábados · 9:00 AM – 1:00 PM",
    ],
    requirements: [
      "No requiere conocimientos previos de inglés.",
      "Edad mínima: 14 años.",
      "Prueba de ubicación gratuita (online o presencial).",
    ],
    includes: [
      "Material didáctico digital y físico.",
      "Acceso al laboratorio multimedia.",
      "Certificado oficial al aprobar el nivel.",
      "Atención personalizada de un tutor asignado.",
    ],
    description:
      "Construye una base sólida en inglés: vocabulario esencial, gramática inicial y conversación cotidiana desde la primera clase.",
  },
  {
    img: c2,
    badge: "Intermedio",
    badgeBg: "bg-navy",
    title: "Curso de inglés Avanzado I",
    lessons: "25 lecciones",
    mode: "Grupal / Individual",
    price: "$560,00",
    level: "B1 / B2 — Intermedio (MCER)",
    duration: "25 lecciones · 3 meses aprox.",
    schedules: [
      "Lun y Mié · 6:00 PM – 8:30 PM",
      "Mar y Jue · 9:00 AM – 11:30 AM",
      "Sábados · 2:00 PM – 6:00 PM",
    ],
    requirements: [
      "Haber aprobado Level 1 o equivalente.",
      "Aprobar la prueba de nivel B1.",
      "Compromiso de asistencia mínima del 85%.",
    ],
    includes: [
      "Talleres semanales de conversación.",
      "Práctica con docentes nativos invitados.",
      "Material complementario online.",
      "Simulacros de exámenes internacionales.",
    ],
    description:
      "Domina estructuras complejas, expresa ideas con fluidez y prepárate para entornos académicos y profesionales en inglés.",
  },
  {
    img: c3,
    badge: "Avanzado",
    badgeBg: "bg-burgundy",
    title: "Curso de inglés Avanzado II",
    lessons: "25 lecciones",
    mode: "Grupal / Individual",
    price: "$560,00",
    level: "C1 / C2 — Avanzado (MCER)",
    duration: "25 lecciones · 3 meses aprox.",
    schedules: [
      "Lun y Mié · 7:00 PM – 9:30 PM",
      "Mar y Jue · 7:00 AM – 9:30 AM",
      "Sábados · 8:00 AM – 12:00 PM",
    ],
    requirements: [
      "Haber aprobado Avanzado I o nivel B2 certificado.",
      "Entrevista oral de admisión.",
      "Pasión por la lectura y debate en inglés.",
    ],
    includes: [
      "Preparación TOEFL, IELTS y Cambridge.",
      "Clases magistrales con expertos.",
      "Acceso a biblioteca digital especializada.",
      "Certificado oficial Michigan Languages Center.",
    ],
    description:
      "Alcanza un dominio cercano al nativo: comunicación profesional, escritura académica y comprensión de cualquier contexto.",
  },
];

export default function Courses() {
  const STORAGE_KEY = "mlc:selected-course";
  const [selected, setSelected] = useState<Course | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const title = JSON.parse(raw) as string;
      return courses.find((c) => c.title === title) ?? null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (selected) localStorage.setItem(STORAGE_KEY, JSON.stringify(selected.title));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, [selected]);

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
                  <button
                    type="button"
                    onClick={() => setSelected(c)}
                    className="group inline-flex items-center gap-1.5 rounded-full bg-navy text-white px-4 py-2.5 text-sm font-semibold hover:bg-primary transition-all"
                  >
                    Matricularse
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden bg-background border-0 shadow-2xl max-h-[90vh] overflow-y-auto">
          {selected && (
            <>
              <div className="relative h-48 md:h-56 overflow-hidden">
                <img src={selected.img} alt={selected.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <span className={`${selected.badgeBg} text-white text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full inline-block mb-3`}>
                    {selected.badge}
                  </span>
                  <DialogHeader className="text-left space-y-1">
                    <DialogTitle className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                      {selected.title}
                    </DialogTitle>
                    <DialogDescription className="text-white/80 text-sm md:text-base">
                      {selected.description}
                    </DialogDescription>
                  </DialogHeader>
                </div>
              </div>

              <div className="p-6 md:p-8 space-y-7">
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="rounded-xl bg-blush dark:bg-secondary p-4">
                    <GraduationCap className="text-primary mb-2" size={20} />
                    <div className="text-[11px] uppercase tracking-widest text-muted-foreground">Nivel</div>
                    <div className="text-sm font-semibold text-navy dark:text-foreground mt-0.5">{selected.level}</div>
                  </div>
                  <div className="rounded-xl bg-blush dark:bg-secondary p-4">
                    <Clock className="text-primary mb-2" size={20} />
                    <div className="text-[11px] uppercase tracking-widest text-muted-foreground">Duración</div>
                    <div className="text-sm font-semibold text-navy dark:text-foreground mt-0.5">{selected.duration}</div>
                  </div>
                  <div className="rounded-xl bg-blush dark:bg-secondary p-4">
                    <BookOpen className="text-primary mb-2" size={20} />
                    <div className="text-[11px] uppercase tracking-widest text-muted-foreground">Modalidad</div>
                    <div className="text-sm font-semibold text-navy dark:text-foreground mt-0.5">{selected.mode}</div>
                  </div>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 text-base font-bold text-navy dark:text-foreground mb-3">
                    <CalendarDays size={18} className="text-primary" />
                    Horarios disponibles
                  </h4>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {selected.schedules.map((s, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2 rounded-lg border border-border px-3 py-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-base font-bold text-navy dark:text-foreground mb-3">Requisitos</h4>
                    <ul className="space-y-2">
                      {selected.requirements.map((r, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <CheckCircle2 size={16} className="text-coral mt-0.5 shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-navy dark:text-foreground mb-3">Incluye</h4>
                    <ul className="space-y-2">
                      {selected.includes.map((r, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <CheckCircle2 size={16} className="text-primary mt-0.5 shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-navy to-burgundy text-white">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-white/70">Inversión total</div>
                    <div className="text-3xl font-extrabold">{selected.price}</div>
                  </div>
                  <a
                    href={`https://wa.me/584120000000?text=${encodeURIComponent(
                      `Hola, quiero matricularme en el "${selected.title}" (${selected.level}). ¿Podrían darme más información?`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-coral text-white px-6 py-3 text-sm font-semibold transition-all shadow-lg"
                  >
                    <MessageCircle size={16} />
                    Matricularme por WhatsApp
                  </a>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
