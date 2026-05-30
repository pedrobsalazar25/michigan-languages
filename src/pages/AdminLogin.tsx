import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Lock, Mail, ShieldCheck } from "lucide-react";
import { useAdmin } from "@/hooks/useAdmin";

export default function AdminLogin() {
  const navigate = useNavigate();
  const { session, isAdmin, loading } = useAdmin();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [bootstrapAvailable, setBootstrapAvailable] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  // Detect whether any admin exists yet (anyone can read the count thanks to RLS bootstrap path? no — we just try a signed-in check after signup. Simpler: probe via has_role won't work unauthenticated. We'll just always show the "Crear cuenta admin" toggle; the insert policy enforces single-admin bootstrap.)
  useEffect(() => {
    setBootstrapAvailable(true);
  }, []);

  useEffect(() => {
    if (!loading && session && isAdmin) navigate("/admin", { replace: true });
  }, [loading, session, isAdmin, navigate]);

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setMsg(null);
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setErr(error.message);
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setMsg(null);
    setBusy(true);
    const redirectUrl = `${window.location.origin}/admin`;
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: redirectUrl },
    });
    if (error) {
      setBusy(false);
      setErr(error.message);
      return;
    }
    // Auto-confirm is on, so a session should exist. Try to grant admin role.
    let userId = data.session?.user.id ?? data.user?.id;
    if (!data.session) {
      const { data: signIn, error: signInErr } = await supabase.auth.signInWithPassword({ email, password });
      if (signInErr) {
        setBusy(false);
        setErr(signInErr.message);
        return;
      }
      userId = signIn.user?.id;
    }
    if (userId) {
      const { error: roleErr } = await supabase
        .from("user_roles")
        .insert({ user_id: userId, role: "admin" });
      if (roleErr) {
        setBusy(false);
        setErr(
          "Cuenta creada, pero no se pudo asignar admin (probablemente ya existe un admin). Inicia sesión con la cuenta admin original.",
        );
        return;
      }
    }
    setBusy(false);
    setMsg("Cuenta admin creada. Redirigiendo…");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-navy via-navy/90 to-primary/40 p-6">
      <div className="w-full max-w-md rounded-3xl bg-background/90 backdrop-blur-xl border border-white/20 shadow-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-11 w-11 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
            <ShieldCheck size={22} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-navy dark:text-foreground">Panel Admin</h1>
            <p className="text-xs text-muted-foreground">Michigan Languages Center</p>
          </div>
        </div>

        <form onSubmit={mode === "signin" ? handleSignIn : handleSignUp} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="pl-9"
                autoComplete="email"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Contraseña</Label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                className="pl-9"
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
              />
            </div>
          </div>

          {err && <p className="text-sm text-destructive">{err}</p>}
          {msg && <p className="text-sm text-emerald-600">{msg}</p>}

          <Button type="submit" disabled={busy} className="w-full">
            {busy ? "…" : mode === "signin" ? "Iniciar sesión" : "Crear cuenta admin"}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm">
          {mode === "signin" ? (
            bootstrapAvailable && (
              <button
                type="button"
                onClick={() => {
                  setMode("signup");
                  setErr(null);
                  setMsg(null);
                }}
                className="text-primary hover:underline font-medium"
              >
                Crear cuenta admin (solo primera vez)
              </button>
            )
          ) : (
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setErr(null);
                setMsg(null);
              }}
              className="text-primary hover:underline font-medium"
            >
              Ya tengo cuenta — iniciar sesión
            </button>
          )}
        </div>

        <div className="mt-6 text-center">
          <Link to="/" className="text-xs text-muted-foreground hover:text-foreground">
            ← Volver al sitio
          </Link>
        </div>
      </div>
    </div>
  );
}
