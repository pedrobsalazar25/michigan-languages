# Hero Carousel — Opción 1 (slides por audiencia)

## Qué se construye

Convertir el Hero actual en un carrusel de 4 slides segmentado por audiencia, manteniendo la estética y CTAs actuales.

## Slides

1. **Niños/adolescentes** — `hero-kids.jpg` — "Inglés desde temprano, futuro sin límites"
2. **Adultos profesionales** — `hero-adults.jpg` — "Acelera tu carrera con inglés real"
3. **Online** — `hero-online.jpg` — "Aprende desde donde estés, con el mismo nivel"
4. **Certificaciones** — `hero-cert.jpg` — "Certifícate con quienes saben enseñar inglés"

Cada slide tiene su propio: imagen de fondo, eyebrow chip, título (con palabras finales en gradient coral), y descripción.

## Comportamiento

- **Crossfade** entre imágenes (1.2s ease-out) — más elegante que slide horizontal
- **Autoplay 6.5s** por slide, loop infinito
- **Pausa en hover/focus** del Hero
- **Swipe táctil** en mobile (umbral 50px)
- **Respeta `prefers-reduced-motion`** — sin autoplay si está activado
- **CTAs fijos** ("Ver cursos" + "Conoce nuestro método") y **stats fijos** (30+, 5.000+, 4.7★) — solo cambia eyebrow/título/descripción
- **Indicadores tipo barra de progreso** en la parte inferior del bloque de texto, una por slide; la activa se llena durante 6.5s con animación CSS sincronizada al autoplay; click para saltar
- **Animación de entrada** del texto en cada cambio (`animate-fade-in` reusando keyframe existente)

## Archivos

- **Editar** `src/components/michigan/Hero.tsx` — reemplazar contenido por versión con carrusel
- **Sin nuevas dependencias**, sin cambios en assets (las 4 imágenes ya existen en `src/assets/michigan/`)

## Detalles técnicos

- Estado: `index` (slide actual), `paused` (hover/focus)
- Las 4 imágenes se montan superpuestas con `opacity-0/100` y `transition-opacity` para crossfade suave (mejor performance que swap)
- Overlay gradient navy (left → right más fuerte a más suave) para garantizar legibilidad del texto sobre cualquier foto
- Keyframe `heroProgress` inline para la barra activa; `animationPlayState: paused` cuando `paused`
- `aria-roledescription="carousel"`, botones con `role="tab"` y `aria-selected`
- `loading="eager"` solo para la primera imagen, resto `lazy`
