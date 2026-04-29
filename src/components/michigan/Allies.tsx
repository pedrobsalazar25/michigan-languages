import { MapPin, Clock, Phone } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import a1 from "@/assets/michigan/aliado1.png";
import a2 from "@/assets/michigan/aliado2.jpg";
import a3 from "@/assets/michigan/aliado3.jpg";
import a1w from "@/assets/michigan/aliado1.webp";
import a2w from "@/assets/michigan/aliado2.webp";
import a3w from "@/assets/michigan/aliado3.webp";

type Ally = {
  logo: string;
  logoWebp: string;
  name: string;
  address: string;
  hours: string;
  phone?: string;
};

const allies: Ally[] = [
  {
    logo: a1,
    logoWebp: a1w,
    name: "Colegio Privado Martha Vecchio",
    address: "Avenida Guzmán Blanco, N 52, Caripe, Estado Monagas, Venezuela",
    hours: "Lun — Vie: 8:00 a.m. – 11:30 a.m. / 2:00 p.m. – 4:30 p.m.",
  },
  {
    logo: a2,
    logoWebp: a2w,
    name: "Escuela Los Kariñas",
    address: "San Miguel Hotel, Golf & Club, Km. 1 Vía la Toscana, Estado Monagas, Venezuela",
    hours: "Lun — Vie: 8:00 a.m. – 11:30 a.m. / 2:00 p.m. – 4:30 p.m.",
  },
  {
    logo: a3,
    logoWebp: a3w,
    name: "Michigan Languages Academy C. A.",
    address:
      "Avenida Rómulo Gallegos, Sector Plaza Kuo, Edif. Carolina, Piso 1, Local 1 — Valle de la Pascua, Guárico",
    hours: "Lun — Vie: 8:00 a.m. – 11:30 a.m. / 2:00 p.m. – 4:30 p.m.",
    phone: "0412.741.87.51 / 0414.346.20.73",
  },
];

function AllyCard({ a }: { a: Ally }) {
  return (
    <article className="reveal glass-card p-6 md:p-7 flex flex-col h-full">
      <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-white shadow-card mb-6">
        <picture>
          <source srcSet={a.logoWebp} type="image/webp" />
          <img src={a.logo} alt={a.name} className="w-full h-full object-cover" loading="lazy" decoding="async" />
        </picture>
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
  );
}

export default function Allies() {
  return (
    <section id="sedes" className="pt-24 md:pt-32 pb-32 md:pb-40 bg-gradient-to-b from-background via-background to-blush dark:to-secondary relative">
      <div className="container">
        <div className="max-w-2xl mb-14">
          <div className="reveal section-label mb-5">Sedes aliadas</div>
          <h2 className="reveal text-4xl md:text-5xl lg:text-6xl font-extrabold text-navy dark:text-foreground leading-[1.08] tracking-tight">
            Contamos con aliados en diversas ciudades del país
          </h2>
        </div>

        {/* Desktop: grid */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-7">
          {allies.map((a, i) => (
            <AllyCard key={i} a={a} />
          ))}
        </div>

        {/* Tablet & mobile: carousel */}
        <div className="lg:hidden">
          <Carousel opts={{ align: "start", loop: true }} className="w-full">
            <CarouselContent className="-ml-4 py-2">
              {allies.map((a, i) => (
                <CarouselItem key={i} className="pl-4 basis-full sm:basis-1/2 h-auto">
                  <AllyCard a={a} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-end gap-2 mt-6">
              <CarouselPrevious className="static translate-y-0" />
              <CarouselNext className="static translate-y-0" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
