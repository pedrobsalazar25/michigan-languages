import { BookOpenText, MessageCircle, PenLine } from "lucide-react";

const steps = [
  {
    Icon: BookOpenText,
    title: "Entender",
    body: "Construimos una base sólida de comprensión auditiva y lectura, paso a paso y sin prisas.",
    color: "text-dusty-purple",
    bg: "bg-blush dark:bg-secondary",
  },
  {
    Icon: MessageCircle,
    title: "Hablar",
    body: "Práctica conversacional intensiva desde el primer día para ganar confianza y fluidez natural.",
    color: "text-primary",
    bg: "bg-light-rose/40 dark:bg-secondary",
  },
  {
    Icon: PenLine,
    title: "Gramática y Escritura",
    body: "Estructura, reglas y escritura para que puedas expresarte con precisión y corrección.",
    color: "text-burgundy",
    bg: "bg-periwinkle/30 dark:bg-secondary",
  },
];

export default function Method() {
  return (
    <section id="metodo" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="reveal section-label mb-5">Nuestro método</div>
          <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-extrabold text-navy dark:text-foreground leading-[1.08] tracking-tight">
            ¿Cómo alcanzarás la <span className="text-primary">fluidez</span>?
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {steps.map((s, i) => (
            <div key={i} className="reveal glass-card p-8 relative overflow-hidden group">
              <div className={`absolute -top-10 -right-10 h-40 w-40 rounded-full ${s.bg} blur-2xl opacity-70`} />

              <div className="relative">
                <div className="flex items-center gap-4">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${s.bg} ${s.color} shadow-card`}>
                    <s.Icon size={26} strokeWidth={2.2} />
                  </div>
                  <div className="text-5xl font-extrabold text-navy/10 dark:text-white/10">
                    0{i + 1}
                  </div>
                </div>

                <h3 className="mt-6 text-2xl font-bold text-navy dark:text-foreground">
                  {s.title}
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
