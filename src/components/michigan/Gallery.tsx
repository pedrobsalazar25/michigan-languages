import { useEffect, useRef, useState } from "react";
import { galleryBlur } from "@/assets/michigan/gallery-blur";

import g1 from "@/assets/michigan/gallery-01.jpg";
import g2 from "@/assets/michigan/gallery-02.jpg";
import g3 from "@/assets/michigan/gallery-03.jpg";
import g4 from "@/assets/michigan/gallery-04.jpg";
import g5 from "@/assets/michigan/gallery-05.jpg";
import g6 from "@/assets/michigan/gallery-06.jpg";
import g7 from "@/assets/michigan/gallery-07.jpg";

// AVIF — 320 / 480 / 640 widths
import g1a320 from "@/assets/michigan/gallery-01-320.avif";
import g2a320 from "@/assets/michigan/gallery-02-320.avif";
import g3a320 from "@/assets/michigan/gallery-03-320.avif";
import g4a320 from "@/assets/michigan/gallery-04-320.avif";
import g5a320 from "@/assets/michigan/gallery-05-320.avif";
import g6a320 from "@/assets/michigan/gallery-06-320.avif";
import g7a320 from "@/assets/michigan/gallery-07-320.avif";
import g1a480 from "@/assets/michigan/gallery-01-480.avif";
import g2a480 from "@/assets/michigan/gallery-02-480.avif";
import g3a480 from "@/assets/michigan/gallery-03-480.avif";
import g4a480 from "@/assets/michigan/gallery-04-480.avif";
import g5a480 from "@/assets/michigan/gallery-05-480.avif";
import g6a480 from "@/assets/michigan/gallery-06-480.avif";
import g7a480 from "@/assets/michigan/gallery-07-480.avif";
import g1a640 from "@/assets/michigan/gallery-01-640.avif";
import g2a640 from "@/assets/michigan/gallery-02-640.avif";
import g3a640 from "@/assets/michigan/gallery-03-640.avif";
import g4a640 from "@/assets/michigan/gallery-04-640.avif";
import g5a640 from "@/assets/michigan/gallery-05-640.avif";
import g6a640 from "@/assets/michigan/gallery-06-640.avif";
import g7a640 from "@/assets/michigan/gallery-07-640.avif";

// WebP — same widths, fallback for browsers without AVIF
import g1w320 from "@/assets/michigan/gallery-01-320.webp";
import g2w320 from "@/assets/michigan/gallery-02-320.webp";
import g3w320 from "@/assets/michigan/gallery-03-320.webp";
import g4w320 from "@/assets/michigan/gallery-04-320.webp";
import g5w320 from "@/assets/michigan/gallery-05-320.webp";
import g6w320 from "@/assets/michigan/gallery-06-320.webp";
import g7w320 from "@/assets/michigan/gallery-07-320.webp";
import g1w480 from "@/assets/michigan/gallery-01-480.webp";
import g2w480 from "@/assets/michigan/gallery-02-480.webp";
import g3w480 from "@/assets/michigan/gallery-03-480.webp";
import g4w480 from "@/assets/michigan/gallery-04-480.webp";
import g5w480 from "@/assets/michigan/gallery-05-480.webp";
import g6w480 from "@/assets/michigan/gallery-06-480.webp";
import g7w480 from "@/assets/michigan/gallery-07-480.webp";
import g1w640 from "@/assets/michigan/gallery-01-640.webp";
import g2w640 from "@/assets/michigan/gallery-02-640.webp";
import g3w640 from "@/assets/michigan/gallery-03-640.webp";
import g4w640 from "@/assets/michigan/gallery-04-640.webp";
import g5w640 from "@/assets/michigan/gallery-05-640.webp";
import g6w640 from "@/assets/michigan/gallery-06-640.webp";
import g7w640 from "@/assets/michigan/gallery-07-640.webp";

// "wide" tiles (col-span-2 row-span-2 / col-span-2 / row-span-2) render
// roughly 2× the width of a standard tile, so they need a different `sizes` hint.
//
// Standard tile widths (CSS px):
//   <768px (mobile, 2-col):     ~50vw  (max ~205 px @ 414 viewport)
//   ≥768px (tablet/desktop, 4-col): ~25vw (~280 px @ 1280, ~360 px @ 1536)
//
// Wide tile widths:
//   <768px (col-span-2):        ~100vw (max ~414 px)
//   ≥768px (col-span-2):        ~50vw  (~640 px @ 1280)
const SIZES_STD = "(max-width: 768px) 50vw, 25vw";
const SIZES_WIDE = "(max-width: 768px) 100vw, 50vw";

type Item = {
  src: string;
  avif320: string;
  avif480: string;
  avif640: string;
  webp320: string;
  webp480: string;
  webp640: string;
  blur: string;
  alt: string;
  className?: string;
  /** Wide tiles use SIZES_WIDE; default false → SIZES_STD. */
  wide?: boolean;
};

const items: Item[] = [
  { src: g1, avif320: g1a320, avif480: g1a480, avif640: g1a640, webp320: g1w320, webp480: g1w480, webp640: g1w640, blur: galleryBlur["gallery-01"], alt: "Estudiantes en clase de inglés en Michigan Languages Center, Maturín", className: "col-span-2 row-span-2", wide: true },
  { src: g2, avif320: g2a320, avif480: g2a480, avif640: g2a640, webp320: g2w320, webp480: g2w480, webp640: g2w640, blur: galleryBlur["gallery-02"], alt: "Actividad grupal de práctica de inglés en aula de Michigan Languages Center" },
  { src: g3, avif320: g3a320, avif480: g3a480, avif640: g3a640, webp320: g3w320, webp480: g3w480, webp640: g3w640, blur: galleryBlur["gallery-03"], alt: "Profesor explicando inglés a estudiantes en Maturín" },
  { src: g4, avif320: g4a320, avif480: g4a480, avif640: g4a640, webp320: g4w320, webp480: g4w480, webp640: g4w640, blur: galleryBlur["gallery-04"], alt: "Instalaciones modernas de Michigan Languages Center en Maturín", className: "row-span-2", wide: true },
  { src: g5, avif320: g5a320, avif480: g5a480, avif640: g5a640, webp320: g5w320, webp480: g5w480, webp640: g5w640, blur: galleryBlur["gallery-05"], alt: "Estudiantes participando en taller de conversación en inglés" },
  { src: g6, avif320: g6a320, avif480: g6a480, avif640: g6a640, webp320: g6w320, webp480: g6w480, webp640: g6w640, blur: galleryBlur["gallery-06"], alt: "Ceremonia de entrega de certificados de inglés Michigan" },
  { src: g7, avif320: g7a320, avif480: g7a480, avif640: g7a640, webp320: g7w320, webp480: g7w480, webp640: g7w640, blur: galleryBlur["gallery-07"], alt: "Evento académico de Michigan Languages Center con estudiantes y profesores", className: "col-span-2", wide: true },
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
  avif320,
  avif480,
  avif640,
  webp320,
  webp480,
  webp640,
  blur,
  alt,
  className = "",
  wide = false,
  priority = false,
}: Item & { priority?: boolean }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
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

  const sizes = wide ? SIZES_WIDE : SIZES_STD;
  const avifSrcSet = `${avif320} 320w, ${avif480} 480w, ${avif640} 640w`;
  const webpSrcSet = `${webp320} 320w, ${webp480} 480w, ${webp640} 640w`;

  return (
    <div
      ref={wrapRef}
      className={`group relative overflow-hidden rounded-2xl shadow-card bg-blush dark:bg-secondary ${className}`}
    >
      <div
        aria-hidden
        className={`absolute inset-0 bg-gradient-to-r from-blush via-light-rose/40 to-blush dark:from-secondary dark:via-muted dark:to-secondary bg-[length:200%_100%] animate-[galleryShimmer_1.6s_linear_infinite] ${
          loaded ? "opacity-0" : "opacity-100"
        } transition-opacity duration-500`}
      />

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
          <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
          <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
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
