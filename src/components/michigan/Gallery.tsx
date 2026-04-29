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
          <Tile src={g1} className="col-span-2 row-span-2" />
          <Tile src={g2} />
          <Tile src={g3} />
          <Tile src={g4} className="row-span-2" />
          <Tile src={g5} />
          <Tile src={g6} />
          <Tile src={g7} className="col-span-2" />
        </div>
      </div>
    </section>
  );
}

function Tile({ src, className = "" }: { src: string; className?: string }) {
  return (
    <div className={`group relative overflow-hidden rounded-2xl shadow-card ${className}`}>
      <img
        src={src}
        alt=""
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}
