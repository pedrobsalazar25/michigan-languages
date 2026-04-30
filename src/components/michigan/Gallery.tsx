import { useEffect, useRef, useState } from "react";
import { galleryBlur } from "@/assets/michigan/gallery-blur";

import g1 from "@/assets/michigan/gallery-01.jpg";
import g2 from "@/assets/michigan/gallery-02.jpg";
import g3 from "@/assets/michigan/gallery-03.jpg";
import g4 from "@/assets/michigan/gallery-04.jpg";
import g5 from "@/assets/michigan/gallery-05.jpg";
import g6 from "@/assets/michigan/gallery-06.jpg";
import g7 from "@/assets/michigan/gallery-07.jpg";

// AVIF — best compression, used as the first <source>
import g1a480 from "@/assets/michigan/gallery-01-480.avif";
import g2a480 from "@/assets/michigan/gallery-02-480.avif";
import g3a480 from "@/assets/michigan/gallery-03-480.avif";
import g4a480 from "@/assets/michigan/gallery-04-480.avif";
import g5a480 from "@/assets/michigan/gallery-05-480.avif";
import g6a480 from "@/assets/michigan/gallery-06-480.avif";
import g7a480 from "@/assets/michigan/gallery-07-480.avif";
import g1a800 from "@/assets/michigan/gallery-01-800.avif";
import g2a800 from "@/assets/michigan/gallery-02-800.avif";
import g3a800 from "@/assets/michigan/gallery-03-800.avif";
import g4a800 from "@/assets/michigan/gallery-04-800.avif";
import g5a800 from "@/assets/michigan/gallery-05-800.avif";
import g6a800 from "@/assets/michigan/gallery-06-800.avif";
import g7a800 from "@/assets/michigan/gallery-07-800.avif";

// WebP — fallback for browsers without AVIF
import g1w480 from "@/assets/michigan/gallery-01-sm.webp";
import g2w480 from "@/assets/michigan/gallery-02-sm.webp";
import g3w480 from "@/assets/michigan/gallery-03-sm.webp";
import g4w480 from "@/assets/michigan/gallery-04-sm.webp";
import g5w480 from "@/assets/michigan/gallery-05-sm.webp";
import g6w480 from "@/assets/michigan/gallery-06-sm.webp";
import g7w480 from "@/assets/michigan/gallery-07-sm.webp";
import g1w800 from "@/assets/michigan/gallery-01-800.webp";
import g2w800 from "@/assets/michigan/gallery-02-800.webp";
import g3w800 from "@/assets/michigan/gallery-03-800.webp";
import g4w800 from "@/assets/michigan/gallery-04-800.webp";
import g5w800 from "@/assets/michigan/gallery-05-800.webp";
import g6w800 from "@/assets/michigan/gallery-06-800.webp";
import g7w800 from "@/assets/michigan/gallery-07-800.webp";

type Item = {
  src: string;
  avif480: string;
  avif800: string;
  webp480: string;
  webp800: string;
  blur: string;
  alt: string;
  className?: string;
};

const items: Item[] = [
  { src: g1, avif480: g1a480, avif800: g1a800, webp480: g1w480, webp800: g1w800, blur: galleryBlur["gallery-01"], alt: "Estudiantes en clase de inglés en Michigan Languages Center, Maturín", className: "col-span-2 row-span-2" },
  { src: g2, avif480: g2a480, avif800: g2a800, webp480: g2w480, webp800: g2w800, blur: galleryBlur["gallery-02"], alt: "Actividad grupal de práctica de inglés en aula de Michigan Languages Center" },
  { src: g3, avif480: g3a480, avif800: g3a800, webp480: g3w480, webp800: g3w800, blur: galleryBlur["gallery-03"], alt: "Profesor explicando inglés a estudiantes en Maturín" },
  { src: g4, avif480: g4a480, avif800: g4a800, webp480: g4w480, webp800: g4w800, blur: galleryBlur["gallery-04"], alt: "Instalaciones modernas de Michigan Languages Center en Maturín", className: "row-span-2" },
  { src: g5, avif480: g5a480, avif800: g5a800, webp480: g5w480, webp800: g5w800, blur: galleryBlur["gallery-05"], alt: "Estudiantes participando en taller de conversación en inglés" },
  { src: g6, avif480: g6a480, avif800: g6a800, webp480: g6w480, webp800: g6w800, blur: galleryBlur["gallery-06"], alt: "Ceremonia de entrega de certificados de inglés Michigan" },
  { src: g7, avif480: g7a480, avif800: g7a800, webp480: g7w480, webp800: g7w800, blur: galleryBlur["gallery-07"], alt: "Evento académico de Michigan Languages Center con estudiantes y profesores", className: "col-span-2" },
];

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 md:py-32 bg-gradient-to-b from-background via-background to-blush dark:to-secondary">
      <div className="container">
        <div className="max-w-2xl mb-14">
          <div className="reveal section-label mb-5">Galería</div>
          <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-extrabold text-navy dark:text-foreground leading-[1.08] tracking-tight">
            Nuestras instalaciones y actividades
          </h2>
        </div>

        <div className="reveal grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 [grid-auto-rows:160px] md:[grid-auto-rows:200px]">
          {items.map((it, i) => (
            <Tile key={i} {...it} priority={i < 2} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Tile({
  src,
  avif480,
  avif800,
  webp480,
  webp800,
  blur,
  alt,
  className = "",
  priority = false,
}: Item & { priority?: boolean }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  // Start fetching the real image as soon as it's within ~400px of the viewport,
  // so by the time the user scrolls there it's already painted.
  const [inView, setInView] = useState(priority);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (inView) return;
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
            break;
          }
        }
      },
      { rootMargin: "400px 0px", threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView]);

  return (
    <div
      ref={wrapRef}
      className={`group relative overflow-hidden rounded-2xl shadow-card bg-blush dark:bg-secondary ${className}`}
    >
      {/* Skeleton shimmer behind the blur, visible until the blur paints. */}
      <div
        aria-hidden
        className={`absolute inset-0 bg-gradient-to-r from-blush via-light-rose/40 to-blush dark:from-secondary dark:via-muted dark:to-secondary bg-[length:200%_100%] animate-[galleryShimmer_1.6s_linear_infinite] ${
          loaded ? "opacity-0" : "opacity-100"
        } transition-opacity duration-500`}
      />

      {/* Tiny blur-up placeholder — inlined as base64, paints instantly. */}
      <img
        src={blur}
        alt=""
        aria-hidden
        className={`absolute inset-0 w-full h-full object-cover scale-110 blur-xl transition-opacity duration-500 ${
          loaded ? "opacity-0" : "opacity-100"
        }`}
      />

      {inView && (
        <picture>
          <source
            type="image/avif"
            srcSet={`${avif480} 480w, ${avif800} 800w`}
            sizes="(max-width: 768px) 50vw, 25vw"
          />
          <source
            type="image/webp"
            srcSet={`${webp480} 480w, ${webp800} 800w`}
            sizes="(max-width: 768px) 50vw, 25vw"
          />
          <img
            src={src}
            alt={alt}
            width={800}
            height={600}
            onLoad={() => setLoaded(true)}
            className={`absolute inset-0 w-full h-full object-cover transition-[opacity,transform] duration-700 group-hover:scale-110 ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority ? "high" : "low"}
          />
        </picture>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <style>{`
        @keyframes galleryShimmer {
          0%   { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
      `}</style>
    </div>
  );
}
