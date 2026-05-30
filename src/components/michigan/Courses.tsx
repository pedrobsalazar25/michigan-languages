import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Users, ArrowRight, Clock, CalendarDays, GraduationCap, CheckCircle2, MessageCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { courses as sharedCourses, type Course as SharedCourse } from "@/data/courses";
import RegistrationModal from "./RegistrationModal";
import SeatCounter, { useSeats } from "./SeatCounter";

type Course = SharedCourse;

const courses: Course[] = sharedCourses;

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
  const [enrolling, setEnrolling] = useState<Course | null>(null);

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
            <CourseCard key={i} c={c} onEnroll={() => setEnrolling(c)} />
          ))}
        </div>
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden bg-background border-0 shadow-2xl max-h-[90vh] overflow-y-auto">
          {selected && (
            <>
              <div className="relative h-48 md:h-56 overflow-hidden">
                <picture>
                  <source srcSet={selected.imgWebp} type="image/webp" />
                  <img src={selected.img} alt={selected.title} className="w-full h-full object-cover" />
                </picture>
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
                    href={`https://wa.me/34604065849?text=${encodeURIComponent(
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

      <RegistrationModal
        open={!!enrolling}
        onOpenChange={(o) => !o && setEnrolling(null)}
        courseTitle={enrolling?.title ?? ""}
        courseSlug={enrolling?.slug ?? ""}
      />
    </section>
  );
}

function CourseCard({ c, onEnroll }: { c: Course; onEnroll: () => void }) {
  const seats = useSeats(c.slug);
  const soldOut = seats !== null && seats <= 0;

  return (
    <article className="reveal glass-card overflow-hidden flex flex-col">
      <div className="relative h-56 overflow-hidden">
        <picture>
          <source srcSet={c.imgWebp} type="image/webp" />
          <img
            src={c.img}
            alt={c.title}
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
            loading="lazy"
            decoding="async"
          />
        </picture>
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

        <div className="mt-4">
          <SeatCounter courseSlug={c.slug} />
        </div>

        <div className="mt-6 pt-5 border-t border-border flex items-center justify-between gap-3">
          <div>
            <div className="text-xs text-muted-foreground uppercase tracking-widest">
              Inversión
            </div>
            <div className="text-2xl font-extrabold text-primary">{c.price}</div>
          </div>
          <div className="flex flex-col gap-2 items-end">
            <button
              type="button"
              onClick={onEnroll}
              disabled={soldOut}
              className="group inline-flex items-center gap-1.5 rounded-full bg-navy text-white px-4 py-2.5 text-sm font-semibold hover:bg-primary transition-all disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-navy"
            >
              {soldOut ? "Inscripción cerrada" : (
                <>
                  Matricularse
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
            <Link
              to={`/cursos/${c.slug}`}
              className="text-xs font-semibold text-navy/70 dark:text-foreground/70 hover:text-primary transition-colors"
            >
              Ver detalle →
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
