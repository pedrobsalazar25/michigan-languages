import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Clock,
  GraduationCap,
  CalendarDays,
  CheckCircle2,
  MessageCircle,
  Monitor,
  Users,
  Award,
} from "lucide-react";
import Header from "@/components/michigan/Header";
import Footer from "@/components/michigan/Footer";
import BottomNav from "@/components/michigan/BottomNav";
import { courses } from "@/data/courses";

const SITE_URL = "https://michigan-bloom-landing.lovable.app";
const TITLE =
  "Cursos de inglés en Maturín — Niveles, duración y modalidad | Michigan Languages Center";
const DESCRIPTION =
  "Conoce todos los cursos de inglés de Michigan Languages Center: niveles A1 a C2 (MCER), duración, horarios y modalidad presencial u online. Inscripciones abiertas en Maturín.";

const Cursos = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Cursos", item: `${SITE_URL}/cursos` },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: courses.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/cursos/${c.slug}`,
      name: c.title,
    })),
  };

  const waMessage = (title: string, level: string) =>
    `https://wa.me/34604065849?text=${encodeURIComponent(
      `Hola, quiero información sobre el "${title}" (${level}).`,
    )}`;

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`${SITE_URL}/cursos`} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={`${SITE_URL}/cursos`} />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(itemListSchema)}</script>
      </Helmet>

      <Header />

      <main>
        {/* Page hero */}
        <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 bg-gradient-to-br from-navy via-burgundy to-primary overflow-hidden">
          <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-coral/30 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-light-rose/20 blur-3xl" />

          <div className="container relative z-10">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium mb-6 transition-colors"
            >
              <ArrowLeft size={16} /> Volver al inicio
            </Link>

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-white text-xs md:text-sm font-medium mb-6">
                <span className="h-2 w-2 rounded-full bg-coral animate-pulse" />
                Inscripciones abiertas
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-[1.05] tracking-tight">
                Cursos de inglés{" "}
                <span className="bg-gradient-to-r from-coral via-light-rose to-white bg-clip-text text-transparent">
                  para cada nivel
                </span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-white/85 leading-relaxed">
                Programas estructurados según el Marco Común Europeo de
                Referencia (MCER). Encuentra el nivel que se ajusta a ti, con
                horarios flexibles y modalidad presencial u online.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Pill icon={GraduationCap} label="Niveles A1 a C2" />
                <Pill icon={Monitor} label="Presencial · Online" />
                <Pill icon={Users} label="Grupal · Individual" />
                <Pill icon={Award} label="Certificado oficial" />
              </div>
            </div>
          </div>
        </section>

        {/* Course detail cards */}
        <section className="py-20 md:py-28 bg-blush dark:bg-secondary">
          <div className="container space-y-16">
            {courses.map((c, idx) => (
              <article
                key={c.slug}
                id={c.slug}
                className="grid lg:grid-cols-5 gap-8 items-start scroll-mt-32"
              >
                {/* Image */}
                <div className="lg:col-span-2">
                  <div className="relative rounded-3xl overflow-hidden shadow-card aspect-[4/3]">
                    <picture>
                      <source type="image/avif" srcSet={c.avifSrcSet} sizes="(max-width: 1024px) 100vw, 40vw" />
                      <source type="image/webp" srcSet={c.webpSrcSet} sizes="(max-width: 1024px) 100vw, 40vw" />
                      <img
                        src={c.img}
                        alt={c.title}
                        width={640}
                        height={480}
                        className="w-full h-full object-cover"
                        loading={idx === 0 ? "eager" : "lazy"}
                        decoding="async"
                      />
                    </picture>
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
                    <span
                      className={`absolute top-4 left-4 ${c.badgeBg} text-white text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg`}
                    >
                      {c.badge}
                    </span>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="text-white/80 text-xs uppercase tracking-widest">
                        Inversión
                      </div>
                      <div className="text-white text-3xl font-extrabold">
                        {c.price}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-3 bg-background rounded-3xl p-6 md:p-8 shadow-card">
                  <h2 className="text-2xl md:text-3xl font-extrabold text-navy dark:text-foreground leading-tight">
                    {c.title}
                  </h2>
                  <p className="mt-3 text-muted-foreground">{c.description}</p>

                  <div className="mt-6 grid sm:grid-cols-3 gap-3">
                    <InfoTile icon={GraduationCap} label="Nivel" value={c.level} />
                    <InfoTile icon={Clock} label="Duración" value={c.duration} />
                    <InfoTile icon={BookOpen} label="Modalidad" value={c.mode} />
                  </div>

                  <div className="mt-7">
                    <h3 className="flex items-center gap-2 text-base font-bold text-navy dark:text-foreground mb-3">
                      <CalendarDays size={18} className="text-primary" />
                      Horarios disponibles
                    </h3>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {c.schedules.map((s, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground flex items-start gap-2 rounded-lg border border-border px-3 py-2"
                        >
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-base font-bold text-navy dark:text-foreground mb-3">
                        Al terminar podrás
                      </h3>
                      <ul className="space-y-2">
                        {c.outcomes.map((r, i) => (
                          <li
                            key={i}
                            className="text-sm text-muted-foreground flex items-start gap-2"
                          >
                            <CheckCircle2
                              size={16}
                              className="text-coral mt-0.5 shrink-0"
                            />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-navy dark:text-foreground mb-3">
                        Requisitos
                      </h3>
                      <ul className="space-y-2">
                        {c.requirements.map((r, i) => (
                          <li
                            key={i}
                            className="text-sm text-muted-foreground flex items-start gap-2"
                          >
                            <CheckCircle2
                              size={16}
                              className="text-primary mt-0.5 shrink-0"
                            />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7">
                    <h3 className="text-base font-bold text-navy dark:text-foreground mb-3">
                      Incluye
                    </h3>
                    <ul className="grid sm:grid-cols-2 gap-2">
                      {c.includes.map((r, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground flex items-start gap-2"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-primary mt-0.5 shrink-0"
                          />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      to={`/cursos/${c.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-navy hover:bg-burgundy text-white px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5"
                    >
                      Ver detalle completo
                    </Link>
                    <a
                      href={waMessage(c.title, c.level)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground px-6 py-3 text-sm font-semibold transition-all shadow-red hover:-translate-y-0.5"
                    >
                      <MessageCircle size={16} />
                      Inscribirme por WhatsApp
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-br from-navy to-burgundy text-white">
          <div className="container text-center max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
              ¿No sabes en qué nivel comenzar?
            </h2>
            <p className="mt-4 text-white/85">
              Realiza nuestra prueba de ubicación gratuita y te asesoramos para
              elegir el curso ideal.
            </p>
            <a
              href="https://wa.me/34604065849?text=Hola,%20quiero%20hacer%20la%20prueba%20de%20ubicación%20gratuita."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground px-7 py-4 text-base font-semibold shadow-red hover:-translate-y-0.5 transition-all"
            >
              <MessageCircle size={18} />
              Solicitar prueba gratuita
            </a>
          </div>
        </section>
      </main>

      <div className="hidden lg:block">
        <Footer />
      </div>
      <BottomNav />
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
    <div className="rounded-xl bg-blush dark:bg-secondary p-4">
      <Icon className="text-primary mb-2" size={20} />
      <div className="text-[11px] uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
      <div className="text-sm font-semibold text-navy dark:text-foreground mt-0.5">
        {value}
      </div>
    </div>
  );
}

export default Cursos;
