import { useCountUp } from "@/hooks/useCountUp";

const stats = [
  { end: 30, suffix: "+", label: "Años de experiencia" },
  { end: 5000, suffix: "+", label: "Estudiantes formados", format: (n: string) => Number(n).toLocaleString("es-VE") },
  { end: 35, suffix: "", label: "Reseñas en Google" },
  { end: 4.7, decimals: 1, suffix: "/5", label: "Calificación Google" },
];

export default function Stats() {
  return (
    <section className="py-16 md:py-20 bg-blush dark:bg-secondary">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
          {stats.map((s, i) => (
            <StatItem key={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({
  end,
  suffix,
  label,
  decimals = 0,
  format,
}: {
  end: number;
  suffix: string;
  label: string;
  decimals?: number;
  format?: (n: string) => string;
}) {
  const { ref, value } = useCountUp(end, 1800, decimals);
  const display = format ? format(value) : value;
  return (
    <div className="reveal text-center px-2">
      <div
        ref={ref}
        className="text-4xl md:text-6xl font-extrabold text-navy dark:text-foreground tracking-tight"
      >
        {display}
        <span className="text-primary">{suffix}</span>
      </div>
      <div className="mt-2 text-sm md:text-base text-muted-foreground font-medium">
        {label}
      </div>
    </div>
  );
}
