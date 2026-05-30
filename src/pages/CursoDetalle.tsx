import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Clock,
  GraduationCap,
  CalendarDays,
  CheckCircle2,
  MessageCircle,
  Award,
  Target,
  Sparkles,
  Users,
  Monitor,
} from "lucide-react";
import Header from "@/components/michigan/Header";
import Footer from "@/components/michigan/Footer";
import BottomNav from "@/components/michigan/BottomNav";
import { courses } from "@/data/courses";
import RegistrationModal from "@/components/michigan/RegistrationModal";
import SeatCounter, { useSeats } from "@/components/michigan/SeatCounter";

const SITE_URL = "https://michigan-bloom-landing.lovable.app";

const CursoDetalle = () => {
  const { slug } = useParams<{ slug: string }>();
  const course = courses.find((c) => c.slug === slug);
  const others = courses.filter((c) => c.slug !== slug);
  const [enrollOpen, setEnrollOpen] = useState(false);
  const seats = useSeats(slug ?? "");
  const soldOut = seats !== null && seats <= 0;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [slug]);

  if (!course) return <Navigate to="/cursos" replace />;

  const pageTitle = `${course.title} — ${course.level} | Michigan Languages Center`;
  const pageDesc = `${course.description} Duración: ${course.duration}. Modalidad: ${course.mode}. Inscripciones abiertas en Maturín.`;
  const canonicalUrl = `${SITE_URL}/cursos/${course.slug}`;

  const courseSchema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.description,
    provider: {
      "@type": "EducationalOrganization",
      name: "Michigan Languages Center",
      sameAs: SITE_URL,
    },
    educationalLevel: course.level,
    timeRequired: course.duration,
    offers: {
      "@type": "Offer",
      price: course.price.replace(/[^0-9.]/g, ""),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: canonicalUrl,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Cursos", item: `${SITE_URL}/cursos` },
      { "@type": "ListItem", position: 3, name: course.title, item: canonicalUrl },
    ],
  };


  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="article" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDesc} />
        <script type="application/ld+json">{JSON.stringify(courseSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <Header />

      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 overflow-hidden">
          <div className="absolute inset-0">
            <picture>
              <source srcSet={course.imgWebp} type="image/webp" />
              <img
                src={course.img}
                alt={`${course.title} — ${course.level}`}
                width={1920}
                height={1080}
                fetchPriority="high"
                decoding="sync"
                className="w-full h-full object-cover"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/75 to-burgundy/70" />
          </div>
          <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-coral/30 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-light-rose/20 blur-3xl" />

          <div className="container relative z-10">
            <div className="flex items-center gap-3 text-white/80 text-sm mb-6">
              <Link to="/" className="hover:text-white">Inicio</Link>
              <span>/</span>
              <Link to="/cursos" className="hover:text-white">Cursos</Link>
              <span>/</span>
              <span className="text-white">{course.title}</span>
            </div>

            <Link
              to="/cursos"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium mb-6 transition-colors"
            >
              <ArrowLeft size={16} /> Todos los cursos
            </Link>

            <div className="max-w-3xl">
              <span
                className={`${course.badgeBg} text-white text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full inline-block mb-5`}
              >
                {course.badge}
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.05] tracking-tight">
                {course.title}
              </h1>
              <p className="mt-6 text-lg md:text-xl text-white/85 leading-relaxed">
                {course.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Pill icon={GraduationCap} label={course.level} />
                <Pill icon={Clock} label={course.duration} />
                <Pill icon={Monitor} label={course.mode} />
              </div>

              <div className="mt-6">
                <SeatCounter courseSlug={course.slug} />
              </div>

              <div className="mt-10 flex flex-wrap gap-4 items-center">
                <button
                  type="button"
                  onClick={() => setEnrollOpen(true)}
                  disabled={soldOut}
                  className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground px-7 py-4 text-base font-semibold shadow-red transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  <MessageCircle size={18} />
                  {soldOut ? "Inscripción cerrada" : "Inscribirme ahora"}
                </button>
                <div className="text-white">
                  <div className="text-xs uppercase tracking-widest text-white/70">
                    Inversión
                  </div>
                  <div className="text-3xl font-extrabold">{course.price}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick info */}
        <section className="py-12 bg-blush dark:bg-secondary">
          <div className="container grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <InfoTile icon={GraduationCap} label="Nivel MCER" value={course.level} />
            <InfoTile icon={Clock} label="Duración" value={course.duration} />
            <InfoTile icon={BookOpen} label="Lecciones" value={course.lessons} />
            <InfoTile icon={Users} label="Modalidad" value={course.mode} />
          </div>
        </section>

        {/* Detail */}
        <section className="py-20 md:py-24 bg-background">
          <div className="container grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-12">
              <Block icon={Target} title="Al terminar este curso podrás">
                <ul className="space-y-3">
                  {course.outcomes.map((r, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <CheckCircle2 size={18} className="text-coral mt-0.5 shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </Block>

              <Block icon={CalendarDays} title="Horarios disponibles">
                <ul className="grid sm:grid-cols-2 gap-3">
                  {course.schedules.map((s, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 rounded-xl border border-border px-4 py-3 text-sm text-muted-foreground"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-muted-foreground">
                  ¿Necesitas un horario distinto? Consulta disponibilidad para
                  modalidad individual.
                </p>
              </Block>

              <Block icon={CheckCircle2} title="Requisitos">
                <ul className="space-y-3">
                  {course.requirements.map((r, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <CheckCircle2 size={18} className="text-primary mt-0.5 shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </Block>

              <Block icon={Sparkles} title="Qué incluye tu inscripción">
                <ul className="grid sm:grid-cols-2 gap-3">
                  {course.includes.map((r, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <CheckCircle2 size={18} className="text-primary mt-0.5 shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </Block>

              <Block icon={Award} title="Certificación">
                <p className="text-muted-foreground">
                  Al aprobar el curso recibirás un certificado oficial de
                  Michigan Languages Center, reconocido por su trayectoria de
                  más de 30 años en Maturín. Para quienes deseen credenciales
                  internacionales (TOEFL, IELTS o Cambridge), ofrecemos
                  preparación específica complementaria.
                </p>
              </Block>
            </div>

            {/* Sticky sidebar */}
            <aside className="lg:col-span-1">
              <div className="lg:sticky lg:top-28 space-y-5 rounded-3xl bg-gradient-to-br from-navy to-burgundy text-white p-6 md:p-8 shadow-card">
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/70">
                    Inversión total
                  </div>
                  <div className="text-4xl font-extrabold mt-1">{course.price}</div>
                  <p className="text-white/75 text-sm mt-1">
                    Pago único o cuotas. Consulta opciones.
                  </p>
                </div>

                <div className="h-px bg-white/15" />

                <ul className="space-y-2.5 text-sm">
                  <SidebarRow label="Nivel" value={course.level} />
                  <SidebarRow label="Duración" value={course.duration} />
                  <SidebarRow label="Modalidad" value={course.mode} />
                </ul>

                <div className="-mt-1">
                  <SeatCounter courseSlug={course.slug} className="bg-white/10 border-white/30 text-white" />
                </div>

                <button
                  type="button"
                  onClick={() => setEnrollOpen(true)}
                  disabled={soldOut}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-coral text-white px-6 py-3.5 text-sm font-semibold transition-all shadow-lg disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-primary"
                >
                  <MessageCircle size={16} />
                  {soldOut ? "Inscripción cerrada" : "Inscribirme ahora"}
                </button>
                <a
                  href="https://wa.me/34604065849?text=Hola,%20quiero%20hacer%20la%20prueba%20de%20ubicación%20gratuita."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 hover:bg-white/15 text-white px-6 py-3 text-sm font-semibold transition-all"
                >
                  Solicitar prueba gratuita
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* Other courses */}
        {others.length > 0 && (
          <section className="py-20 bg-blush dark:bg-secondary">
            <div className="container">
              <h2 className="text-2xl md:text-3xl font-extrabold text-navy dark:text-foreground mb-8">
                Otros cursos disponibles
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {others.map((o) => (
                  <Link
                    key={o.slug}
                    to={`/cursos/${o.slug}`}
                    className="group glass-card overflow-hidden flex flex-col sm:flex-row hover:-translate-y-1 transition-all"
                  >
                    <div className="relative sm:w-48 h-40 sm:h-auto shrink-0 overflow-hidden">
                      <picture>
                        <source srcSet={o.imgWebp} type="image/webp" />
                        <img
                          src={o.img}
                          alt={o.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          loading="lazy"
                          decoding="async"
                        />
                      </picture>
                      <span
                        className={`absolute top-3 left-3 ${o.badgeBg} text-white text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full`}
                      >
                        {o.badge}
                      </span>
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="text-lg font-bold text-navy dark:text-foreground leading-snug">
                        {o.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                        {o.description}
                      </p>
                      <div className="mt-auto pt-4 flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {o.level}
                        </span>
                        <span className="text-primary text-sm font-semibold group-hover:translate-x-1 transition-transform">
                          Ver detalle →
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <div className="hidden lg:block">
        <Footer />
      </div>
      <BottomNav />

      <RegistrationModal
        open={enrollOpen}
        onOpenChange={setEnrollOpen}
        courseTitle={course.title}
        courseSlug={course.slug}
      />
    </div>
  );
};

function Pill({
  icon: Icon,
  label,
}: {
  icon: typeof GraduationCap;
  label: string;
}) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 backdrop-blur text-white/90 px-4 py-2 text-sm">
      <Icon size={16} /> {label}
    </span>
  );
}

function InfoTile({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof GraduationCap;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-background p-5 shadow-card">
      <Icon className="text-primary mb-2" size={22} />
      <div className="text-[11px] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
      <div className="text-sm font-semibold text-navy dark:text-foreground mt-0.5">
        {value}
      </div>
    </div>
  );
}

function Block({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof GraduationCap;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="flex items-center gap-3 text-2xl font-extrabold text-navy dark:text-foreground mb-5">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blush dark:bg-secondary text-primary">
          <Icon size={20} />
        </span>
        {title}
      </h2>
      {children}
    </div>
  );
}

function SidebarRow({ label, value }: { label: string; value: string }) {
  return (
    <li className="flex items-start justify-between gap-3">
      <span className="text-white/70">{label}</span>
      <span className="text-white font-semibold text-right">{value}</span>
    </li>
  );
}

export default CursoDetalle;
