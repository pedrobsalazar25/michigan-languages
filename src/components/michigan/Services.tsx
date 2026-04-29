import audiobook from "@/assets/michigan/icon-audiobook.png";
import test from "@/assets/michigan/icon-test.png";
import touchscreen from "@/assets/michigan/icon-touchscreen.png";
import university from "@/assets/michigan/icon-university.png";
import learning from "@/assets/michigan/icon-learning.png";
import lab from "@/assets/michigan/icon-lab.png";
import audiobookW from "@/assets/michigan/icon-audiobook.webp";
import testW from "@/assets/michigan/icon-test.webp";
import touchscreenW from "@/assets/michigan/icon-touchscreen.webp";
import universityW from "@/assets/michigan/icon-university.webp";
import learningW from "@/assets/michigan/icon-learning.webp";
import labW from "@/assets/michigan/icon-lab.webp";

const services = [
  { icon: audiobook, iconWebp: audiobookW, title: "Apoyo Audiovisual", body: "Recursos audiovisuales modernos que enriquecen cada lección y aceleran el aprendizaje." },
  { icon: test, iconWebp: testW, title: "Evaluaciones Continuas", body: "Instructores que realizan seguimiento constante para garantizar la excelencia de tu progreso." },
  { icon: touchscreen, iconWebp: touchscreenW, title: "Flexibilidad Total", body: "Métodos que se adaptan a tu ritmo de aprendizaje y a tu disponibilidad de tiempo." },
  { icon: university, iconWebp: universityW, title: "Modalidades Presencial y Online", body: "Clases presenciales en Maturín o a través de WhatsApp. Tú eliges cómo aprender." },
  { icon: learning, iconWebp: learningW, title: "Certificaciones", body: "Reconocidos por entes nacionales e internacionales en diversos países." },
  { icon: lab, iconWebp: labW, title: "Laboratorio Virtual", body: "Virtualización exitosa y proactiva de actividades y prácticas complementarias." },
];

export default function Services() {
  return (
    <section className="py-24 md:py-32 bg-navy relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-navy via-navy to-background" />
      <div className="absolute top-20 left-10 h-80 w-80 rounded-full bg-primary/15 blur-3xl" />
      <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-dusty-purple/30 blur-3xl" />

      <div className="container relative">
        <div className="max-w-2xl mb-16">
          <div className="reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-xs font-semibold uppercase tracking-widest mb-5">
            Servicios
          </div>
          <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.08] tracking-tight">
            Todo lo que necesitas para{" "}
            <span className="bg-gradient-to-r from-coral to-light-rose bg-clip-text text-transparent">
              triunfar
            </span>
          </h2>
          <p className="reveal mt-5 text-lg text-white/70">
            Una experiencia educativa integral diseñada para acompañarte en cada
            etapa de tu camino al inglés fluido.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="reveal rounded-2xl p-7 bg-white/[0.30] backdrop-blur-xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.18)] hover:-translate-y-1.5 hover:bg-white/[0.38] transition-all duration-500"
            >
              <picture className="block mb-5" style={{ filter: "brightness(0) invert(1)" }}>
                <source srcSet={s.iconWebp} type="image/webp" />
                <img
                  src={s.icon}
                  alt=""
                  aria-hidden="true"
                  width={48}
                  height={48}
                  className="h-12 w-12 object-contain"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <h3 className="text-xl font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-white/80 leading-relaxed text-sm">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
