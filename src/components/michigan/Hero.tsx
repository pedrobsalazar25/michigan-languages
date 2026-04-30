import { useEffect, useRef, useState } from "react";
import { ArrowRight, Star, GraduationCap, Briefcase, Monitor, Award, type LucideIcon } from "lucide-react";

// Hero slide #1 — LCP. Multiple widths so mobile downloads ~22 KB instead of 50+ KB.
import heroKidsA640 from "@/assets/michigan/hero-kids-640.avif";
import heroKidsA1024 from "@/assets/michigan/hero-kids-1024.avif";
import heroKidsA1376 from "@/assets/michigan/hero-kids-1376.avif";
import heroKidsW640 from "@/assets/michigan/hero-kids-640.webp";
import heroKidsW1024 from "@/assets/michigan/hero-kids-1024.webp";
import heroKidsW1376 from "@/assets/michigan/hero-kids-1376.webp";
// Slide #2 — prefetched after LCP for instant transition.
import heroAdultsA640 from "@/assets/michigan/hero-adults-640.avif";
import heroAdultsA1024 from "@/assets/michigan/hero-adults-1024.avif";
import heroAdultsA1376 from "@/assets/michigan/hero-adults-1376.avif";
import heroAdultsW640 from "@/assets/michigan/hero-adults-640.webp";
import heroAdultsW1024 from "@/assets/michigan/hero-adults-1024.webp";
import heroAdultsW1376 from "@/assets/michigan/hero-adults-1376.webp";
import heroOnlineA640 from "@/assets/michigan/hero-online-640.avif";
import heroOnlineA1024 from "@/assets/michigan/hero-online-1024.avif";
import heroOnlineA1376 from "@/assets/michigan/hero-online-1376.avif";
import heroOnlineW640 from "@/assets/michigan/hero-online-640.webp";
import heroOnlineW1024 from "@/assets/michigan/hero-online-1024.webp";
import heroOnlineW1376 from "@/assets/michigan/hero-online-1376.webp";
import heroCertA640 from "@/assets/michigan/hero-cert-640.avif";
import heroCertA1024 from "@/assets/michigan/hero-cert-1024.avif";
import heroCertA1376 from "@/assets/michigan/hero-cert-1376.avif";
import heroCertW640 from "@/assets/michigan/hero-cert-640.webp";
import heroCertW1024 from "@/assets/michigan/hero-cert-1024.webp";
import heroCertW1376 from "@/assets/michigan/hero-cert-1376.webp";

type Slide = {
  avifSrcSet: string;
  webpSrcSet: string;
  fallback: string;
  eyebrow: string;
  titleStart: string;
  titleAccent: string;
  description: string;
  navLabel: string;
  navIcon: LucideIcon;
};

const HERO_SIZES = "100vw";

const slides: Slide[] = [
  {
    avifSrcSet: `${heroKidsA640} 640w, ${heroKidsA1024} 1024w, ${heroKidsA1376} 1376w`,
    webpSrcSet: `${heroKidsW640} 640w, ${heroKidsW1024} 1024w, ${heroKidsW1376} 1376w`,
    fallback: heroKidsW1024,
    eyebrow: "Inglés para niños y adolescentes",
    titleStart: "Inglés desde temprano,",
    titleAccent: "futuro sin límites",
    description:
      "Programas diseñados para que niños y jóvenes aprendan jugando, ganen confianza y construyan una base sólida para toda la vida.",
    navLabel: "Niños",
    navIcon: GraduationCap,
  },
  {
    avifSrcSet: `${heroAdultsA640} 640w, ${heroAdultsA1024} 1024w, ${heroAdultsA1376} 1376w`,
    webpSrcSet: `${heroAdultsW640} 640w, ${heroAdultsW1024} 1024w, ${heroAdultsW1376} 1376w`,
    fallback: heroAdultsW1024,
    eyebrow: "Adultos y profesionales",
    titleStart: "Acelera tu carrera",
    titleAccent: "con inglés real",
    description:
      "Cursos prácticos enfocados en negocios, viajes y comunicación profesional. Aprende lo que de verdad vas a usar.",
    navLabel: "Adultos",
    navIcon: Briefcase,
  },
  {
    avifSrcSet: `${heroOnlineA640} 640w, ${heroOnlineA1024} 1024w, ${heroOnlineA1376} 1376w`,
    webpSrcSet: `${heroOnlineW640} 640w, ${heroOnlineW1024} 1024w, ${heroOnlineW1376} 1376w`,
    fallback: heroOnlineW1024,
    eyebrow: "Clases en vivo, 100% online",
    titleStart: "Aprende desde donde estés,",
    titleAccent: "con el mismo nivel",
    description:
      "Mismo profesor, mismo método, misma calidad — ahora desde tu casa, tu trabajo o cualquier lugar del mundo.",
    navLabel: "Online",
    navIcon: Monitor,
  },
  {
    avifSrcSet: `${heroCertA640} 640w, ${heroCertA1024} 1024w, ${heroCertA1376} 1376w`,
    webpSrcSet: `${heroCertW640} 640w, ${heroCertW1024} 1024w, ${heroCertW1376} 1376w`,
    fallback: heroCertW1024,
    eyebrow: "TOEFL · IELTS · Cambridge",
    titleStart: "Certifícate con quienes",
    titleAccent: "saben enseñar inglés",
    description:
      "Preparación intensiva y personalizada para los exámenes internacionales que abren puertas a universidades y trabajos en el exterior.",
    navLabel: "Certificaciones",
    navIcon: Award,
  },
];

const AUTOPLAY_MS = 6500;
// 1×1 transparent gif as <img src> placeholder; the actual pixels come from <source srcSet>.
const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  // Track which slides have ever been shown so we mount them lazily.
  const [mounted, setMounted] = useState<Set<number>>(() => new Set([0]));
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setMounted((prev) => {
      if (prev.has(index)) return prev;
      const next = new Set(prev);
      next.add(index);
      return next;
    });
  }, [index]);

  // After LCP paints, prefetch slide #2 so the first auto-advance is instant.
  // Picks the *same* variant the browser will resolve from the <picture> srcset
  // (matching viewport width) so the prefetch is reused — not re-downloaded.
  // Also skips the prefetch if the resource is already in HTTP/preload cache.
  useEffect(() => {
    if (typeof window === "undefined") return;

    const next = slides[1];
    if (!next) return;

    // Pick the smallest srcset entry whose width >= viewport CSS width × DPR.
    // Mirrors the algorithm browsers use for `<source srcset … sizes="100vw">`.
    const pickVariant = (srcset: string): string => {
      const entries = srcset
        .split(",")
        .map((s) => s.trim())
        .map((s) => {
          const [url, w] = s.split(/\s+/);
          return { url, w: parseInt(w, 10) || 0 };
        })
        .sort((a, b) => a.w - b.w);
      const target = Math.ceil(window.innerWidth * (window.devicePixelRatio || 1));
      const match = entries.find((e) => e.w >= target) ?? entries[entries.length - 1];
      return match.url;
    };

    const href = pickVariant(next.avifSrcSet);

    // Skip if already fetched (covers reloads with warm HTTP cache, HMR, and
    // subsequent renders) — checked via PerformanceResourceTiming.
    const alreadyFetched =
      performance.getEntriesByType("resource").some((e) => e.name.endsWith(href)) ||
      !!document.head.querySelector(`link[rel="prefetch"][href="${href}"]`);
    if (alreadyFetched) return;

    const schedule =
      (window as unknown as {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      }).requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500));

    const handle = schedule(
      () => {
        const link = document.createElement("link");
        link.rel = "prefetch";
        link.as = "image";
        link.type = "image/avif";
        link.href = href;
        (link as HTMLLinkElement & { fetchPriority?: string }).fetchPriority = "low";
        document.head.appendChild(link);
      },
      { timeout: 2500 }
    );
    return () => {
      const cancel =
        (window as unknown as { cancelIdleCallback?: (h: number) => void }).cancelIdleCallback ??
        ((h: number) => window.clearTimeout(h));
      cancel(handle);
    };
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, index]);

  const goTo = (i: number) => setIndex((i + slides.length) % slides.length);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) goTo(index + (dx < 0 ? 1 : -1));
    touchStartX.current = null;
  };

  const current = slides[index];

  return (
    <section
      className="relative min-h-[100svh] flex items-center overflow-hidden pt-28 pb-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-roledescription="carousel"
      aria-label="Audiencias Michigan Languages Center"
    >
      {/* LCP hero image is preloaded at build time via the Vite plugin in vite.config.ts
          (uses the hashed asset URL with fetchpriority="high"), so no runtime preload here. */}

      {/* Slides background — only mount slides that have been shown at least once. */}
      <div className="absolute inset-0">
        {slides.map((s, i) => {
          if (!mounted.has(i)) return null;
          const isFirst = i === 0;
          const isActive = i === index;
          // Keep the first slide's alt stable so it's always present in the
          // initial HTML — helps Lighthouse identify a single LCP element.
          const alt = isFirst || isActive
            ? `${s.eyebrow} — Michigan Languages Center, Maturín`
            : "";
          return (
            <picture key={s.fallback}>
              <source type="image/avif" srcSet={s.avifSrcSet} sizes={HERO_SIZES} />
              <source type="image/webp" srcSet={s.webpSrcSet} sizes={HERO_SIZES} />
              <img
                src={s.fallback}
                alt={alt}
                aria-hidden={!isActive}
                width={1376}
                height={768}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1200ms] ease-out ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
                loading={isFirst ? "eager" : "lazy"}
                fetchPriority={isFirst ? "high" : "low"}
                decoding="async"
              />
            </picture>
          );
        })}
        {/* Solid color fallback under not-yet-mounted slides so background never flashes. */}
        <div className="absolute inset-0 bg-navy -z-10" aria-hidden />
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/65 to-navy/30" />
      <div className="absolute inset-0 bg-navy/25" />

      {/* decorative blobs — second blob hidden on mobile to lighten paint cost */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-coral/20 blur-3xl" />
      <div className="hidden md:block absolute -bottom-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-burgundy/30 blur-3xl" />

      <div className="container relative z-10">
        <div className="max-w-3xl">
          {/* Slide content (changes) */}
          <div key={index} className="animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-white text-xs md:text-sm font-medium mb-6">
              <span className="h-2 w-2 rounded-full bg-coral animate-pulse" />
              {current.eyebrow}
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-tight">
              {current.titleStart}{" "}
              <span className="bg-gradient-to-r from-coral via-light-rose to-white bg-clip-text text-transparent">
                {current.titleAccent}
              </span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-white/85 max-w-2xl leading-relaxed">
              {current.description}
            </p>
          </div>

          {/* Fixed CTAs */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="/cursos"
              className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-4 text-base font-semibold shadow-red hover:bg-primary-hover transition-all hover:-translate-y-0.5"
            >
              Ver cursos
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#metodo"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 backdrop-blur text-white px-7 py-4 text-base font-semibold hover:bg-white/15 transition-all hover:-translate-y-0.5"
            >
              Conoce nuestro método
            </a>
          </div>

          {/* glass stat strip */}
          <div className="mt-10 inline-flex flex-wrap items-stretch gap-0 glass-dark rounded-2xl overflow-hidden">
            <Stat label="Años" value="30+" />
            <Divider />
            <Stat label="Estudiantes" value="5.000+" />
            <Divider />
            <Stat
              label="Google"
              value={
                <span className="inline-flex items-center gap-1">
                  4.7 <Star size={14} className="fill-coral text-coral" />
                </span>
              }
            />
          </div>

          {/* Slide navigation buttons with active state + progress */}
          <div
            className="mt-10 flex flex-wrap gap-2 sm:gap-3"
            role="tablist"
            aria-label="Seleccionar audiencia"
          >
            {slides.map((s, i) => {
              const Icon = s.navIcon;
              const active = i === index;
              return (
                <button
                  key={i}
                  role="tab"
                  aria-selected={active}
                  aria-label={`Ir a: ${s.eyebrow}`}
                  onClick={() => goTo(i)}
                  className={`group relative inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium overflow-hidden transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-coral ${
                    active
                      ? "bg-white text-navy shadow-lg"
                      : "border border-white/30 bg-white/5 text-white/85 hover:bg-white/15 hover:text-white md:backdrop-blur"
                  }`}
                >
                  <Icon size={16} className="relative z-10" />
                  <span className="relative z-10">{s.navLabel}</span>
                  {/* Progress fill on active */}
                  {active && (
                    <span
                      key={`fill-${index}`}
                      className="absolute inset-y-0 left-0 bg-coral/20 animate-[heroProgress_6500ms_linear_forwards]"
                      style={{
                        animationPlayState: paused ? "paused" : "running",
                      }}
                      aria-hidden
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* curve bottom — matches Stats section background for seamless transition */}
      <div className="absolute -bottom-px inset-x-0 h-16 bg-blush dark:bg-secondary [clip-path:ellipse(75%_100%_at_50%_100%)] z-10" />

      <style>{`
        @keyframes heroProgress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
}

// Suppress unused `BLANK` warning if tree-shaken
void BLANK;

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="px-5 md:px-6 py-3.5">
      <div className="text-white text-lg md:text-xl font-bold leading-tight">{value}</div>
      <div className="text-white/70 text-[11px] uppercase tracking-widest">{label}</div>
    </div>
  );
}

function Divider() {
  return <div className="w-px bg-white/15" />;
}
