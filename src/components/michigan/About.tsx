import { Check } from "lucide-react";
import about from "@/assets/michigan/gallery-12.jpg";
import aboutA480 from "@/assets/michigan/gallery-12-about-480.avif";
import aboutA720 from "@/assets/michigan/gallery-12-about-720.avif";
import aboutA960 from "@/assets/michigan/gallery-12-about-960.avif";
import aboutW480 from "@/assets/michigan/gallery-12-about-480.webp";
import aboutW720 from "@/assets/michigan/gallery-12-about-720.webp";
import aboutW960 from "@/assets/michigan/gallery-12-about-960.webp";

const values = ["Ética", "Compromiso", "Excelencia", "Mejoramiento Continuo"];

export default function About() {
  return (
    <section id="nosotros" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute -left-40 top-32 h-80 w-80 rounded-full bg-blush dark:bg-secondary blur-3xl opacity-60" />

      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div>
            <div className="reveal section-label mb-5">Quiénes somos</div>
            <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-extrabold text-navy dark:text-foreground leading-[1.05] tracking-tight">
              La nueva forma de aprender y dominar el{" "}
              <span className="text-primary">inglés</span>
            </h2>
            <p className="reveal mt-6 text-lg text-muted-foreground leading-relaxed">
              Somos una institución especializada en la enseñanza del idioma inglés con
              más de 30 años de experiencia y una larga tradición educativa.
            </p>
            <p className="reveal mt-4 text-base text-muted-foreground leading-relaxed">
              Brindamos la manera de aprender y dominar el inglés desde su etapa
              inicial hasta alcanzar un óptimo desempeño. Nuestra misión es ser la
              institución líder en sistemas de enseñanza del idioma inglés, aportando
              a cada uno de nuestros egresados destrezas y conocimientos que les
              permitan desarrollarse de manera exitosa en cualquier ámbito.
            </p>

            <div className="reveal mt-8 grid grid-cols-2 gap-3">
              {values.map((v) => (
                <div
                  key={v}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-sm"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Check size={16} strokeWidth={3} />
                  </span>
                  <span className="font-semibold text-navy dark:text-foreground text-sm">
                    {v}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-coral/30 via-light-rose/20 to-periwinkle/20 blur-2xl" />
            <div className="relative rounded-[2rem] overflow-hidden shadow-deep">
              <picture>
                <source
                  type="image/avif"
                  srcSet={`${aboutA480} 480w, ${aboutA720} 720w, ${aboutA960} 960w`}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <source
                  type="image/webp"
                  srcSet={`${aboutW480} 480w, ${aboutW720} 720w, ${aboutW960} 960w`}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <img
                  src={about}
                  alt="Michigan Languages Center"
                  width={960}
                  height={1264}
                  className="w-full h-[480px] md:h-[560px] object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
            </div>

            <div className="absolute -bottom-6 -left-6 md:-left-10 glass rounded-2xl px-5 py-4 max-w-[260px] shadow-card">
              <div className="text-3xl font-extrabold text-primary">30+</div>
              <div className="text-sm font-semibold text-navy dark:text-foreground">
                años formando profesionales
              </div>
            </div>

            <div className="absolute -top-6 -right-4 md:-right-8 glass rounded-2xl px-4 py-3 shadow-card animate-float">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                Maturín · Venezuela
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
