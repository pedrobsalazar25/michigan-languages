import { useEffect, useState } from "react";
import { Home, BookOpen, MapPin, Phone, MessageCircle } from "lucide-react";

const PHONE = "584120000000";
const WHATSAPP_URL = `https://wa.me/${PHONE}?text=${encodeURIComponent(
  "Hola, quiero información sobre los cursos de Michigan Languages Center"
)}`;
const TEL_URL = `tel:+${PHONE}`;

export default function BottomNav() {
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    const ids = ["cursos", "sedes"];
    const update = () => {
      const y = window.scrollY + window.innerHeight / 3;
      let current = "top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const handleTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const baseItem =
    "flex flex-col items-center justify-center gap-1 py-2 rounded-xl transition-colors";
  const inactive = "text-navy/70 dark:text-foreground/70";
  const activeCls = "text-primary";

  return (
    <>
      {/* Spacer so content isn't hidden behind the fixed nav */}
      <div
        className="lg:hidden"
        style={{ height: "calc(84px + env(safe-area-inset-bottom, 0px))" }}
        aria-hidden
      />

      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-50"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
        aria-label="Navegación inferior"
      >
        <div className="mx-3 mb-3 rounded-2xl bg-white/80 dark:bg-card/80 backdrop-blur-xl border border-white/40 dark:border-border shadow-[0_8px_32px_rgba(20,28,101,0.18)]">
          <ul className="grid grid-cols-5 items-end h-[72px] px-2">
            <li>
              <a
                href="#"
                onClick={handleTop}
                className={`${baseItem} ${active === "top" ? activeCls : inactive}`}
              >
                <Home size={22} strokeWidth={active === "top" ? 2.5 : 2} />
                <span className="text-[10px] font-semibold tracking-wide">Inicio</span>
              </a>
            </li>

            <li>
              <a
                href="#cursos"
                className={`${baseItem} ${active === "cursos" ? activeCls : inactive}`}
              >
                <BookOpen size={22} strokeWidth={active === "cursos" ? 2.5 : 2} />
                <span className="text-[10px] font-semibold tracking-wide">Cursos</span>
              </a>
            </li>

            {/* WhatsApp - center elevated FAB */}
            <li className="flex justify-center">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contactar por WhatsApp"
                className="relative -mt-7 h-16 w-16 rounded-full bg-primary text-primary-foreground shadow-[0_10px_24px_hsl(var(--primary)/0.45)] flex items-center justify-center hover:bg-primary-hover active:scale-95 transition-all"
              >
                <span className="absolute -top-0.5 -right-0.5 h-3 w-3">
                  <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500 border-2 border-white" />
                </span>
                <MessageCircle size={26} strokeWidth={2.2} />
              </a>
            </li>

            <li>
              <a
                href="#sedes"
                className={`${baseItem} ${active === "sedes" ? activeCls : inactive}`}
              >
                <MapPin size={22} strokeWidth={active === "sedes" ? 2.5 : 2} />
                <span className="text-[10px] font-semibold tracking-wide">Sedes</span>
              </a>
            </li>

            <li>
              <a
                href={TEL_URL}
                className={`${baseItem} ${inactive} hover:text-primary`}
              >
                <Phone size={22} />
                <span className="text-[10px] font-semibold tracking-wide">Llamar</span>
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}
