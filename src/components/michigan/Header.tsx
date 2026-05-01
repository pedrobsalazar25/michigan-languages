import { useEffect, useState } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";
import logo from "@/assets/michigan/logo-menu.png";
import logoWebp128 from "@/assets/michigan/logo-menu-128.webp";
import logoWebp256 from "@/assets/michigan/logo-menu-256.webp";
import { useTheme } from "@/hooks/useTheme";

const links = [
  { href: "/#nosotros", label: "Nosotros" },
  { href: "/cursos", label: "Cursos" },
  { href: "/#metodo", label: "Método" },
  { href: "/#galeria", label: "Galería" },
  { href: "/#sedes", label: "Sedes" },
  { href: "/#contacto", label: "Contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="container">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 md:px-6 py-3 transition-all duration-500 ${
            scrolled ? "glass shadow-card" : "bg-transparent"
          }`}
        >
          <a
            href="#"
            className={`flex items-center gap-2 rounded-xl transition-all ${
              scrolled ? "" : "bg-white/95 backdrop-blur px-3 py-1.5 shadow-card"
            }`}
          >
            <picture>
              <source type="image/webp" srcSet={`${logoWebp128} 1x, ${logoWebp256} 2x`} />
              <img
                src={logo}
                alt="Michigan Languages Center"
                className="h-10 md:h-12 w-auto"
                width={160}
                height={48}
                fetchPriority="low"
                decoding="async"
              />
            </picture>
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  scrolled ? "text-navy dark:text-foreground" : "text-white"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className={`p-2 rounded-full transition-all ${
                scrolled
                  ? "text-navy dark:text-foreground hover:bg-blush dark:hover:bg-secondary"
                  : "text-white hover:bg-white/15"
              }`}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a
              href="/#contacto"
              className="hidden md:inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold shadow-red hover:bg-primary-hover transition-all hover:-translate-y-0.5"
            >
              Inscríbete
            </a>
            <button
              className={`lg:hidden p-2 rounded-full ${
                scrolled ? "text-navy dark:text-foreground" : "text-white"
              }`}
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden mt-2 glass rounded-2xl p-4 animate-fade-up">
            <nav className="flex flex-col gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-xl text-navy dark:text-foreground text-sm font-medium hover:bg-blush dark:hover:bg-secondary"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="/#contacto"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold shadow-red"
              >
                Inscríbete
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
