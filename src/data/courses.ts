import c1 from "@/assets/michigan/curso-michigan-1.jpg";
import c2 from "@/assets/michigan/curso-michigan-3.jpg";
import c3 from "@/assets/michigan/curso-michigan-2.jpg";
import c1w from "@/assets/michigan/curso-michigan-1.webp";
import c2w from "@/assets/michigan/curso-michigan-3.webp";
import c3w from "@/assets/michigan/curso-michigan-2.webp";

export type Course = {
  slug: string;
  img: string;
  imgWebp: string;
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
