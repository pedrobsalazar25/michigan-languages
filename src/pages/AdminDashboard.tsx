import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAdmin } from "@/hooks/useAdmin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CheckCircle2,
  Clock,
  Image as ImageIcon,
  LogOut,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";
import type { Database } from "@/integrations/supabase/types";

type Registration = Database["public"]["Tables"]["registrations"]["Row"];
type PaymentMethod = Database["public"]["Enums"]["payment_method"];

const METHOD_LABEL: Record<PaymentMethod, string> = {
  pago_movil: "Pago móvil",
  transferencia: "Transferencia",
  divisas: "Divisas",
  zelle: "Zelle",
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { session, isAdmin, loading } = useAdmin();
  const [rows, setRows] = useState<Registration[]>([]);
  const [filter, setFilter] = useState<"all" | "pendiente" | "pagado">("all");
  const [payingFor, setPayingFor] = useState<Registration | null>(null);
  const [proofUrls, setProofUrls] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!loading && (!session || !isAdmin)) navigate("/admin/login", { replace: true });
  }, [loading, session, isAdmin, navigate]);

  const load = async () => {
    const { data, error } = await supabase
      .from("registrations")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
      return;
    }
    setRows(data ?? []);
  };

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin]);

  useEffect(() => {
    if (!isAdmin) return;
    const ch = supabase
      .channel("registrations_admin")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "registrations" },
        () => load(),
      )
      .subscribe();
    return () => {
      supabase.removeChannel(ch);
    };
  }, [isAdmin]);

  const filtered = useMemo(
    () => (filter === "all" ? rows : rows.filter((r) => r.status === filter)),
    [rows, filter],
  );

  const stats = useMemo(() => {
    const pendientes = rows.filter((r) => r.status === "pendiente").length;
    const pagados = rows.filter((r) => r.status === "pagado").length;
    return { total: rows.length, pendientes, pagados };
  }, [rows]);

  const handleViewProof = async (path: string) => {
    if (proofUrls[path]) {
      window.open(proofUrls[path], "_blank");
      return;
    }
    const { data, error } = await supabase.storage
      .from("payment-proofs")
      .createSignedUrl(path, 60 * 10);
    if (error || !data) {
      toast({ title: "Error", description: error?.message ?? "No se pudo abrir", variant: "destructive" });
      return;
    }
    setProofUrls((p) => ({ ...p, [path]: data.signedUrl }));
    window.open(data.signedUrl, "_blank");
  };

  const handleRevert = async (r: Registration) => {
    if (!confirm(`Revertir a pendiente la inscripción de ${r.nombre}? El cupo regresará.`)) return;
    const { error } = await supabase
      .from("registrations")
      .update({ status: "pendiente", payment_method: null, payment_proof_path: null })
      .eq("id", r.id);
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
  };

  const handleDelete = async (r: Registration) => {
    if (!confirm(`Eliminar inscripción de ${r.nombre}? Esta acción no se puede deshacer.`)) return;
    const { error } = await supabase.from("registrations").delete().eq("id", r.id);
    if (error) toast({ title: "Error", description: error.message, variant: "destructive" });
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/admin/login");
  };

  if (loading || isAdmin === null) {
    return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Cargando…</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      <header className="border-b bg-background/80 backdrop-blur sticky top-0 z-10">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h1 className="font-extrabold text-navy dark:text-foreground">Panel Admin</h1>
              <p className="text-xs text-muted-foreground">{session?.user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
              Ver sitio
            </Link>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut size={14} className="mr-1.5" /> Salir
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard label="Total" value={stats.total} />
          <StatCard label="Pendientes" value={stats.pendientes} tone="warning" />
          <StatCard label="Pagados" value={stats.pagados} tone="success" />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
            Todas
          </FilterChip>
          <FilterChip active={filter === "pendiente"} onClick={() => setFilter("pendiente")}>
            Pendientes
          </FilterChip>
          <FilterChip active={filter === "pagado"} onClick={() => setFilter("pagado")}>
            Pagados
          </FilterChip>
        </div>

        <div className="rounded-2xl border bg-card shadow-sm overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Teléfono</TableHead>
                <TableHead>Curso</TableHead>
                <TableHead>Horario</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Método</TableHead>
                <TableHead>Comprobante</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-10 text-muted-foreground">
                    No hay inscripciones.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((r) => (
                  <TableRow key={r.id}>
                    <TableCell className="text-xs whitespace-nowrap">
                      {new Date(r.created_at).toLocaleString("es-VE", {
                        dateStyle: "short",
                        timeStyle: "short",
                      })}
                    </TableCell>
                    <TableCell className="font-medium">{r.nombre}</TableCell>
                    <TableCell className="text-sm">
                      <a
                        href={`https://wa.me/${r.telefono.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {r.telefono}
                      </a>
                    </TableCell>
                    <TableCell className="text-sm">{r.course_title}</TableCell>
                    <TableCell className="text-xs">{r.horario}</TableCell>
                    <TableCell>
                      {r.status === "pagado" ? (
                        <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30">
                          <CheckCircle2 size={12} className="mr-1" /> Pagado
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-amber-700 border-amber-500/40 bg-amber-500/10">
                          <Clock size={12} className="mr-1" /> Pendiente
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-xs">
                      {r.payment_method ? METHOD_LABEL[r.payment_method] : "—"}
                    </TableCell>
                    <TableCell>
                      {r.payment_proof_path ? (
                        <button
                          onClick={() => handleViewProof(r.payment_proof_path!)}
                          className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                        >
                          <ImageIcon size={12} /> Ver
                        </button>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        {r.status === "pendiente" ? (
                          <Button size="sm" onClick={() => setPayingFor(r)}>
                            Marcar pagado
                          </Button>
                        ) : (
                          <Button size="sm" variant="outline" onClick={() => handleRevert(r)}>
                            <RotateCcw size={12} className="mr-1" /> Revertir
                          </Button>
                        )}
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleDelete(r)}
                          title="Eliminar"
                        >
                          <Trash2 size={14} />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </main>

      <MarkPaidDialog
        registration={payingFor}
        onClose={() => setPayingFor(null)}
        onDone={() => {
          setPayingFor(null);
        }}
      />
    </div>
  );
}

function StatCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone?: "warning" | "success";
}) {
  const ring =
    tone === "warning"
      ? "ring-amber-500/30"
      : tone === "success"
        ? "ring-emerald-500/30"
        : "ring-border";
  return (
    <div className={`rounded-2xl bg-card p-5 ring-1 ${ring} shadow-sm`}>
      <p className="text-xs text-muted-foreground uppercase tracking-wide">{label}</p>
      <p className="text-3xl font-extrabold mt-1">{value}</p>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
        active
          ? "bg-primary text-primary-foreground"
          : "bg-muted text-muted-foreground hover:bg-muted/70"
      }`}
    >
      {children}
    </button>
  );
}

function MarkPaidDialog({
  registration,
  onClose,
  onDone,
}: {
  registration: Registration | null;
  onClose: () => void;
  onDone: () => void;
}) {
  const [method, setMethod] = useState<PaymentMethod | "">("");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    if (registration) {
      setMethod("");
      setFile(null);
      setErr(null);
    }
  }, [registration]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!registration || !method || !file) {
      setErr("Selecciona método y comprobante.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setErr("La imagen excede 8 MB.");
      return;
    }
    setBusy(true);
    setErr(null);

    const ext = file.name.split(".").pop() ?? "jpg";
    const path = `${registration.id}-${Date.now()}.${ext}`;
    const { error: upErr } = await supabase.storage
      .from("payment-proofs")
      .upload(path, file, { upsert: false, contentType: file.type });
    if (upErr) {
      setBusy(false);
      setErr(upErr.message);
      return;
    }

    const { error: updErr } = await supabase
      .from("registrations")
      .update({
        status: "pagado",
        payment_method: method,
        payment_proof_path: path,
      })
      .eq("id", registration.id);

    setBusy(false);
    if (updErr) {
      setErr(updErr.message);
      return;
    }
    toast({ title: "Pago registrado", description: `${registration.nombre} marcado como pagado.` });
    onDone();
  };

  return (
    <Dialog open={!!registration} onOpenChange={(o) => !o && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Marcar como pagado</DialogTitle>
          <DialogDescription>
            {registration && (
              <>
                {registration.nombre} — {registration.course_title}
              </>
            )}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label>Método de pago</Label>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(METHOD_LABEL) as PaymentMethod[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMethod(m)}
                  className={`px-3 py-2.5 rounded-lg border text-sm font-medium transition ${
                    method === m
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background hover:bg-muted border-border"
                  }`}
                >
                  {METHOD_LABEL[m]}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="proof">Comprobante (imagen)</Label>
            <Input
              id="proof"
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              required
            />
            <p className="text-xs text-muted-foreground">JPG/PNG, máx. 8 MB.</p>
          </div>

          {err && <p className="text-sm text-destructive">{err}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={onClose} disabled={busy}>
              Cancelar
            </Button>
            <Button type="submit" disabled={busy || !method || !file}>
              {busy ? "Guardando…" : "Confirmar pago"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
