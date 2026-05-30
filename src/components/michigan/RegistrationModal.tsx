import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MessageCircle, Mail, GraduationCap } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

const SCHEDULES = [
  "Mañana: 8:00 a.m. – 11:30 a.m.",
  "Tarde: 2:00 p.m. – 4:30 p.m.",
  "Sábado: 9:00 a.m. – 12:00 p.m.",
];

const WA_NUMBER = "584249199660";
const EMAIL_TO = "info@cursosmichigan.com";

type Props = {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  courseTitle: string;
  courseSlug: string;
};

export default function RegistrationModal({ open, onOpenChange, courseTitle, courseSlug }: Props) {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [horario, setHorario] = useState("");
  const [isDesktop, setIsDesktop] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 768px)");
    const onChange = () => setIsDesktop(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) {
      setNombre("");
      setTelefono("");
      setHorario("");
      setError(null);
    }
  }, [open]);

  const validate = () => {
    const n = nombre.trim();
    const t = telefono.trim();
    if (!n || n.length > 100) return "Ingresa tu nombre completo (máx. 100 caracteres).";
    if (!/^[+\d\s()-]{7,20}$/.test(t)) return "Ingresa un teléfono válido.";
    if (!horario) return "Selecciona un horario disponible.";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setSubmitting(true);

    const n = nombre.trim();
    const t = telefono.trim();

    // Persist registration (best-effort; do not block WhatsApp/email if it fails)
    try {
      await supabase.from("registrations").insert({
        course_slug: courseSlug,
        course_title: courseTitle,
        nombre: n,
        telefono: t,
        horario,
      });
    } catch {
      /* non-blocking */
    }

    if (isDesktop) {
      const subject = `Nueva inscripción - ${courseTitle}`;
      const body = `Nueva inscripción - Michigan Languages Center\n\nNombre: ${n}\nTeléfono: ${t}\nCurso: ${courseTitle}\nHorario: ${horario}`;
      window.location.href = `mailto:${EMAIL_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    } else {
      const msg = `Nueva inscripción - Michigan Languages Center\n\nNombre: ${n}\nTeléfono: ${t}\nCurso: ${courseTitle}\nHorario: ${horario}`;
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    }
    setSubmitting(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg p-0 overflow-hidden border-0 shadow-2xl bg-background/70 backdrop-blur-xl">
        <div className="relative p-6 md:p-8">
          <div className="absolute -top-20 -right-20 h-56 w-56 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-navy/20 blur-3xl pointer-events-none" />

          <DialogHeader className="text-left relative">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/15 text-primary mb-3">
              <GraduationCap size={22} />
            </div>
            <DialogTitle className="text-2xl font-extrabold text-navy dark:text-foreground">
              Formulario de inscripción
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Completa tus datos y te confirmamos tu cupo.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4 relative">
            <div className="space-y-1.5">
              <Label htmlFor="reg-nombre">Nombre completo</Label>
              <Input
                id="reg-nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej. María Pérez"
                maxLength={100}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reg-telefono">Teléfono / WhatsApp</Label>
              <Input
                id="reg-telefono"
                type="tel"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                placeholder="Ej. +58 424 919 9660"
                maxLength={20}
                required
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reg-curso">Curso</Label>
              <Input id="reg-curso" value={courseTitle} readOnly className="bg-muted/50 cursor-not-allowed" />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="reg-horario">Horarios disponibles</Label>
              <select
                id="reg-horario"
                value={horario}
                onChange={(e) => setHorario(e.target.value)}
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base md:text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="" disabled>Selecciona un horario</option>
                {SCHEDULES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {error && (
              <p className="text-sm text-destructive" role="alert">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3.5 text-sm font-semibold transition-all shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isDesktop ? (
                <>
                  <Mail size={16} />
                  {submitting ? "Enviando…" : "Enviar inscripción"}
                </>
              ) : (
                <>
                  <MessageCircle size={16} />
                  {submitting ? "Enviando…" : "Enviar por WhatsApp"}
                </>
              )}
            </button>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
