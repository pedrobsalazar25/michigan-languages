import { useEffect, useState } from "react";
import { Home, BookOpen, MapPin, Phone } from "lucide-react";

function WhatsAppIcon({ size = 26 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.564-1.318.114-.215.114-.444.114-.687 0-.43-.158-.71-.616-.93-.244-.115-.244-.158-1.046-.547zM16.444 26.69h-.014a10.62 10.62 0 0 1-5.337-1.46l-.387-.23-3.974 1.046 1.06-3.875-.244-.4a10.557 10.557 0 0 1-1.617-5.595c0-5.842 4.756-10.598 10.598-10.598a10.594 10.594 0 0 1 10.598 10.612c-.014 5.842-4.756 10.5-10.683 10.5zm9.018-19.616A12.74 12.74 0 0 0 16.444 3.34c-7.04 0-12.762 5.722-12.762 12.762 0 2.235.587 4.426 1.704 6.36L3.564 29l6.703-1.762a12.7 12.7 0 0 0 6.087 1.547h.005c7.04 0 12.762-5.722 12.762-12.762a12.704 12.704 0 0 0-3.66-8.95z" />
    </svg>
  );
}

const WHATSAPP_PHONE = "34604065849";
const TEL_PHONE = "584249199660";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(
  "Hola, quiero información sobre los cursos de Michigan Languages Center"
)}`;
const TEL_URL = `tel:+${TEL_PHONE}`;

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
                href="/cursos"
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
                className="relative -mt-7 h-16 w-16 rounded-full bg-primary text-primary-foreground shadow-[0_10px_24px_hsl(var(--primary)/0.45)] flex items-center justify-center hover:bg-primary-hover hover:shadow-[0_12px_28px_hsl(var(--primary)/0.55)] active:scale-95 transition-all"
              >
                <span className="absolute -top-0.5 -right-0.5 h-3 w-3">
                  <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500 border-2 border-white" />
                </span>
                <WhatsAppIcon size={28} />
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
