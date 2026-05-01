import c1 from "@/assets/michigan/curso-michigan-1.jpg";
import c2 from "@/assets/michigan/curso-michigan-3.jpg";
import c3 from "@/assets/michigan/curso-michigan-2.jpg";
import c1w from "@/assets/michigan/curso-michigan-1.webp";
import c2w from "@/assets/michigan/curso-michigan-3.webp";
import c3w from "@/assets/michigan/curso-michigan-2.webp";

// Responsive variants (avif + webp, 400/640/960)
import c1a400 from "@/assets/michigan/curso-michigan-1-400.avif";
import c1a640 from "@/assets/michigan/curso-michigan-1-640.avif";
import c1a960 from "@/assets/michigan/curso-michigan-1-960.avif";
import c1w400 from "@/assets/michigan/curso-michigan-1-400.webp";
import c1w640 from "@/assets/michigan/curso-michigan-1-640.webp";
import c1w960 from "@/assets/michigan/curso-michigan-1-960.webp";

// Note: data order is c1=level-1 (file 1), c2=avanzado-i (file 3), c3=avanzado-ii (file 2)
import c2a400 from "@/assets/michigan/curso-michigan-3-400.avif";
import c2a640 from "@/assets/michigan/curso-michigan-3-640.avif";
import c2a960 from "@/assets/michigan/curso-michigan-3-960.avif";
import c2w400 from "@/assets/michigan/curso-michigan-3-400.webp";
import c2w640 from "@/assets/michigan/curso-michigan-3-640.webp";
import c2w960 from "@/assets/michigan/curso-michigan-3-960.webp";

import c3a400 from "@/assets/michigan/curso-michigan-2-400.avif";
import c3a640 from "@/assets/michigan/curso-michigan-2-640.avif";
import c3a960 from "@/assets/michigan/curso-michigan-2-960.avif";
import c3w400 from "@/assets/michigan/curso-michigan-2-400.webp";
import c3w640 from "@/assets/michigan/curso-michigan-2-640.webp";
import c3w960 from "@/assets/michigan/curso-michigan-2-960.webp";

const srcset = (a: string, b: string, c: string) =>
  `${a} 400w, ${b} 640w, ${c} 960w`;

export type Course = {
  slug: string;
  img: string;
  imgWebp: string;
  /** AVIF srcset, "url 400w, url 640w, url 960w". */
  avifSrcSet: string;
  /** WebP srcset, "url 400w, url 640w, url 960w". */
  webpSrcSet: string;
  badge: string;
  badgeBg: string;
  title: string;
  lessons: string;
  mode: string;
  price: string;
  level: string;
  duration: string;
  schedules: string[];
  requirements: string[];
  includes: string[];
  description: string;
  outcomes: string[];
};

export const courses: Course[] = [
  {
    slug: "level-1",
    img: c1,
    imgWebp: c1w,
    avifSrcSet: srcset(c1a400, c1a640, c1a960),
    webpSrcSet: srcset(c1w400, c1w640, c1w960),
    badge: "Principiante",
    badgeBg: "bg-coral",
    title: "Curso de inglés Level 1",
    lessons: "30 lecciones",
    mode: "Grupal / Individual · Presencial u Online",
    price: "$650,00",
    level: "A1 — Principiante (MCER)",
    duration: "30 lecciones · 4 meses aprox.",
    schedules: [
      "Lun, Mié y Vie · 8:00 AM – 10:00 AM",
      "Mar y Jue · 4:00 PM – 6:30 PM",
      "Sábados · 9:00 AM – 1:00 PM",
    ],
    requirements: [
      "No requiere conocimientos previos de inglés.",
      "Edad mínima: 14 años.",
      "Prueba de ubicación gratuita (online o presencial).",
    ],
    includes: [
      "Material didáctico digital y físico.",
      "Acceso al laboratorio multimedia.",
      "Certificado oficial al aprobar el nivel.",
      "Atención personalizada de un tutor asignado.",
    ],
    description:
      "Construye una base sólida en inglés: vocabulario esencial, gramática inicial y conversación cotidiana desde la primera clase.",
    outcomes: [
      "Presentarte y mantener conversaciones cotidianas.",
      "Comprender frases de uso frecuente.",
      "Escribir mensajes simples y descripciones cortas.",
    ],
  },
  {
    slug: "avanzado-i",
    img: c2,
    imgWebp: c2w,
    avifSrcSet: srcset(c2a400, c2a640, c2a960),
    webpSrcSet: srcset(c2w400, c2w640, c2w960),
    badge: "Intermedio",
    badgeBg: "bg-navy",
    title: "Curso de inglés Avanzado I",
    lessons: "25 lecciones",
    mode: "Grupal / Individual · Presencial u Online",
    price: "$560,00",
    level: "B1 / B2 — Intermedio (MCER)",
    duration: "25 lecciones · 3 meses aprox.",
    schedules: [
      "Lun y Mié · 6:00 PM – 8:30 PM",
      "Mar y Jue · 9:00 AM – 11:30 AM",
      "Sábados · 2:00 PM – 6:00 PM",
    ],
    requirements: [
      "Haber aprobado Level 1 o equivalente.",
      "Aprobar la prueba de nivel B1.",
      "Compromiso de asistencia mínima del 85%.",
    ],
    includes: [
      "Talleres semanales de conversación.",
      "Práctica con docentes nativos invitados.",
      "Material complementario online.",
      "Simulacros de exámenes internacionales.",
    ],
    description:
      "Domina estructuras complejas, expresa ideas con fluidez y prepárate para entornos académicos y profesionales en inglés.",
    outcomes: [
      "Sostener conversaciones fluidas sobre temas variados.",
      "Redactar correos y textos profesionales.",
      "Comprender películas, podcasts y noticias en inglés.",
    ],
  },
  {
    slug: "avanzado-ii",
    img: c3,
    imgWebp: c3w,
    avifSrcSet: srcset(c3a400, c3a640, c3a960),
    webpSrcSet: srcset(c3w400, c3w640, c3w960),
    badge: "Avanzado",
    badgeBg: "bg-burgundy",
    title: "Curso de inglés Avanzado II",
    lessons: "25 lecciones",
    mode: "Grupal / Individual · Presencial u Online",
    price: "$560,00",
    level: "C1 / C2 — Avanzado (MCER)",
    duration: "25 lecciones · 3 meses aprox.",
    schedules: [
      "Lun y Mié · 7:00 PM – 9:30 PM",
      "Mar y Jue · 7:00 AM – 9:30 AM",
      "Sábados · 8:00 AM – 12:00 PM",
    ],
    requirements: [
      "Haber aprobado Avanzado I o nivel B2 certificado.",
      "Entrevista oral de admisión.",
      "Pasión por la lectura y debate en inglés.",
    ],
    includes: [
      "Preparación TOEFL, IELTS y Cambridge.",
      "Clases magistrales con expertos.",
      "Acceso a biblioteca digital especializada.",
      "Certificado oficial Michigan Languages Center.",
    ],
    description:
      "Alcanza un dominio cercano al nativo: comunicación profesional, escritura académica y comprensión de cualquier contexto.",
    outcomes: [
      "Comunicarte con dominio cercano al nativo.",
      "Escribir ensayos y reportes académicos.",
      "Aprobar exámenes internacionales (TOEFL/IELTS/Cambridge).",
    ],
  },
];
