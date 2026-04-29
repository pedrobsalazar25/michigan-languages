# Bottom Nav Bar para Mobile y Tablet

## Qué se construye

Un nuevo componente `BottomNav` fijo en la parte inferior, visible solo en mobile y tablet (`< lg`), que reemplaza al footer en esos breakpoints. Diseño glassmorphism consistente con el resto del sitio.

## Items (Opción A)

```text
┌─────────────────────────────────────────────┐
│  Inicio   Cursos    [WA]    Sedes   Llamar  │
│   Home   BookOpen   ●●●     MapPin  Phone   │
└─────────────────────────────────────────────┘
```

1. **Inicio** — vuelve al top con scroll suave
2. **Cursos** — scroll a `#cursos`
3. **WhatsApp** — botón circular central elevado (FAB), color rojo brand, con punto verde animado (en línea), abre `wa.me` con mensaje pre-llenado
4. **Sedes** — scroll a `#sedes`
5. **Llamar** — `tel:+58...` directo

## Comportamiento

- Visible solo en `< lg` (mobile + tablet). En desktop se mantiene el header + footer actual.
- Footer (`<Footer />`) se oculta en `< lg` con `hidden lg:block`.
- **Scroll-spy**: el item activo se resalta en color primary cuando su sección está visible.
- **Safe-area**: respeta `env(safe-area-inset-bottom)` para iPhones con home indicator.
- **Spacer**: se añade un espacio equivalente a la altura del nav para que el último contenido no quede tapado.
- WhatsApp se abre en pestaña nueva (`target="_blank"`).

## Estética

- Tarjeta flotante con margen (`mx-3 mb-3`), bordes redondeados `rounded-2xl`
- Fondo `bg-white/80` + `backdrop-blur-xl` + borde sutil
- Sombra navy difusa
- Botón WhatsApp: 64x64px, elevado `-mt-7`, fondo primary, sombra roja, badge verde con `animate-ping`
- Iconos lucide-react (Home, BookOpen, MessageCircle, MapPin, Phone)
- Labels micro-tipografía (10px, semibold, tracking-wide)
- Modo dark soportado

## Archivos a tocar

- **Crear** `src/components/michigan/BottomNav.tsx` — el componente
- **Editar** `src/pages/Index.tsx` — montar `<BottomNav />` y envolver `<Footer />` con `<div className="hidden lg:block">`

## Detalles técnicos

- Scroll-spy: `useEffect` con listener de scroll pasivo, calcula sección activa según `offsetTop` vs `scrollY + windowHeight/3`
- Teléfono y mensaje WhatsApp parametrizados como constantes al inicio del archivo (fácil de cambiar)
- Sin dependencias nuevas
