import { useEffect, useRef, useState } from "react";
import { galleryBlur } from "@/assets/michigan/gallery-blur";

import g1 from "@/assets/michigan/gallery-01.jpg";
import g2 from "@/assets/michigan/gallery-02.jpg";
import g3 from "@/assets/michigan/gallery-03.jpg";
import g4 from "@/assets/michigan/gallery-04.jpg";
import g5 from "@/assets/michigan/gallery-05.jpg";
import g6 from "@/assets/michigan/gallery-06.jpg";
import g7 from "@/assets/michigan/gallery-07.jpg";
import g1w from "@/assets/michigan/gallery-01.webp";
import g2w from "@/assets/michigan/gallery-02.webp";
import g3w from "@/assets/michigan/gallery-03.webp";
import g4w from "@/assets/michigan/gallery-04.webp";
import g5w from "@/assets/michigan/gallery-05.webp";
import g6w from "@/assets/michigan/gallery-06.webp";
import g7w from "@/assets/michigan/gallery-07.webp";
import g1ws from "@/assets/michigan/gallery-01-sm.webp";
import g2ws from "@/assets/michigan/gallery-02-sm.webp";
import g3ws from "@/assets/michigan/gallery-03-sm.webp";
import g4ws from "@/assets/michigan/gallery-04-sm.webp";
import g5ws from "@/assets/michigan/gallery-05-sm.webp";
import g6ws from "@/assets/michigan/gallery-06-sm.webp";
import g7ws from "@/assets/michigan/gallery-07-sm.webp";

type Item = {
  src: string;
  webp: string;
  webpSm: string;
  blur: string;
  alt: string;
  className?: string;
};

const items: Item[] = [
  { src: g1, webp: g1w, webpSm: g1ws, blur: galleryBlur["gallery-01"], alt: "Estudiantes en clase de inglés en Michigan Languages Center, Maturín", className: "col-span-2 row-span-2" },
  { src: g2, webp: g2w, webpSm: g2ws, blur: galleryBlur["gallery-02"], alt: "Actividad grupal de práctica de inglés en aula de Michigan Languages Center" },
  { src: g3, webp: g3w, webpSm: g3ws, blur: galleryBlur["gallery-03"], alt: "Profesor explicando inglés a estudiantes en Maturín" },
  { src: g4, webp: g4w, webpSm: g4ws, blur: galleryBlur["gallery-04"], alt: "Instalaciones modernas de Michigan Languages Center en Maturín", className: "row-span-2" },
  { src: g5, webp: g5w, webpSm: g5ws, blur: galleryBlur["gallery-05"], alt: "Estudiantes participando en taller de conversación en inglés" },
  { src: g6, webp: g6w, webpSm: g6ws, blur: galleryBlur["gallery-06"], alt: "Ceremonia de entrega de certificados de inglés Michigan" },
  { src: g7, webp: g7w, webpSm: g7ws, blur: galleryBlur["gallery-07"], alt: "Evento académico de Michigan Languages Center con estudiantes y profesores", className: "col-span-2" },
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
  webp,
  webpSm,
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
            type="image/webp"
            srcSet={`${webpSm} 480w, ${webp} 1200w`}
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
