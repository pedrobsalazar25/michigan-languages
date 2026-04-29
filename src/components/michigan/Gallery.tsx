import g1 from "@/assets/michigan/gallery-01.jpg";
import g2 from "@/assets/michigan/gallery-02.jpg";
import g3 from "@/assets/michigan/gallery-03.jpg";
import g4 from "@/assets/michigan/gallery-04.jpg";
import g5 from "@/assets/michigan/gallery-05.jpg";
import g6 from "@/assets/michigan/gallery-06.jpg";
import g7 from "@/assets/michigan/gallery-07.jpg";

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
          <Tile src={g1} alt="Estudiantes en clase de inglés en Michigan Languages Center, Maturín" className="col-span-2 row-span-2" />
          <Tile src={g2} alt="Actividad grupal de práctica de inglés en aula de Michigan Languages Center" />
          <Tile src={g3} alt="Profesor explicando inglés a estudiantes en Maturín" />
          <Tile src={g4} alt="Instalaciones modernas de Michigan Languages Center en Maturín" className="row-span-2" />
          <Tile src={g5} alt="Estudiantes participando en taller de conversación en inglés" />
          <Tile src={g6} alt="Ceremonia de entrega de certificados de inglés Michigan" />
          <Tile src={g7} alt="Evento académico de Michigan Languages Center con estudiantes y profesores" className="col-span-2" />
        </div>
      </div>
    </section>
  );
}

function Tile({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`group relative overflow-hidden rounded-2xl shadow-card ${className}`}>
      <img
        src={src}
        alt={alt}
        width={800}
        height={600}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}
