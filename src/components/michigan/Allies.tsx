import { MapPin, Clock, Phone } from "lucide-react";
import a1 from "@/assets/michigan/aliado1.png";
import a2 from "@/assets/michigan/aliado2.jpg";
import a3 from "@/assets/michigan/aliado3.jpg";

const allies = [
  {
    logo: a1,
    name: "Colegio Privado Martha Vecchio",
    address: "Avenida Guzmán Blanco, N 52, Caripe, Estado Monagas, Venezuela",
    hours: "Lun — Vie: 8:00 a.m. – 11:30 a.m. / 2:00 p.m. – 4:30 p.m.",
  },
  {
    logo: a2,
    name: "Escuela Los Kariñas",
    address: "San Miguel Hotel, Golf & Club, Km. 1 Vía la Toscana, Estado Monagas, Venezuela",
    hours: "Lun — Vie: 8:00 a.m. – 11:30 a.m. / 2:00 p.m. – 4:30 p.m.",
  },
  {
    logo: a3,
    name: "Michigan Languages Academy C. A.",
    address:
      "Avenida Rómulo Gallegos, Sector Plaza Kuo, Edif. Carolina, Piso 1, Local 1 — Valle de la Pascua, Guárico",
    hours: "Lun — Vie: 8:00 a.m. – 11:30 a.m. / 2:00 p.m. – 4:30 p.m.",
    phone: "0412.741.87.51 / 0414.346.20.73",
  },
];

export default function Allies() {
  return (
    <section id="sedes" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="max-w-2xl mb-14">
          <div className="reveal section-label mb-5">Sedes aliadas</div>
          <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-extrabold text-navy dark:text-foreground leading-[1.08] tracking-tight">
            Contamos con aliados en diversas ciudades del país
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {allies.map((a, i) => (
            <article key={i} className="reveal glass-card p-6 md:p-7 flex flex-col">
              <div className="w-full h-48 sm:h-52 md:h-56 rounded-2xl bg-white shadow-card mb-6 flex items-center justify-center p-5 md:p-6">
                <img src={a.logo} alt={a.name} className="max-h-full max-w-full object-contain" loading="lazy" />
              </div>
              <h3 className="text-xl font-bold text-navy dark:text-foreground leading-snug">
                {a.name}
              </h3>

              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-3">
                  <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                  <span>{a.address}</span>
                </li>
                <li className="flex gap-3">
                  <Clock size={18} className="text-dusty-purple shrink-0 mt-0.5" />
                  <span>{a.hours}</span>
                </li>
                {a.phone && (
                  <li className="flex gap-3">
                    <Phone size={18} className="text-burgundy shrink-0 mt-0.5" />
                    <span>{a.phone}</span>
                  </li>
                )}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
