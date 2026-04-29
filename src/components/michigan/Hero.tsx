import headerBg from "@/assets/michigan/header-bg.png";
import { ArrowRight, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden pt-28 pb-20">
      <img
        src={headerBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-navy/30" />

      {/* decorative blobs */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-coral/20 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-burgundy/30 blur-3xl" />

      <div className="container relative z-10">
        <div className="max-w-3xl">
          <div className="reveal inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark text-white text-xs md:text-sm font-medium mb-6">
            <span className="h-2 w-2 rounded-full bg-coral animate-pulse" />
            Más de 30 años formando estudiantes
          </div>

          <h1 className="reveal text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-tight">
            Domina el inglés y abre las{" "}
            <span className="bg-gradient-to-r from-coral via-light-rose to-white bg-clip-text text-transparent">
              puertas de tu futuro
            </span>
          </h1>

          <p className="reveal mt-6 text-lg md:text-xl text-white/85 max-w-2xl leading-relaxed">
            En Michigan Languages Center enseñamos inglés con método, compromiso y
            más de tres décadas de experiencia en Maturín, Venezuela.
          </p>

          <div className="reveal mt-9 flex flex-wrap gap-4">
            <a
              href="#cursos"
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
          <div className="reveal mt-10 inline-flex flex-wrap items-stretch gap-0 glass-dark rounded-2xl overflow-hidden">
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
        </div>
      </div>

      {/* curve bottom */}
      <div className="absolute bottom-0 inset-x-0 h-16 bg-background [clip-path:ellipse(75%_100%_at_50%_100%)]" />
    </section>
  );
}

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
