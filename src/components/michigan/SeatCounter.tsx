import { useEffect, useState } from "react";
import { Users, AlertTriangle, Ban } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

type Props = {
  courseSlug: string;
  className?: string;
};

// Lightweight module-level cache so seat counts persist across navigation/remounts.
const seatCache: Record<string, number> = {};
const seatListeners: Record<string, Set<(n: number) => void>> = {};
let realtimeInitialized = false;

function setSeats(slug: string, n: number) {
  seatCache[slug] = n;
  seatListeners[slug]?.forEach((cb) => cb(n));
}

function initRealtime() {
  if (realtimeInitialized) return;
  realtimeInitialized = true;
  supabase
    .channel("course_seats_changes")
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "course_seats" },
      (payload) => {
        const row = (payload.new ?? payload.old) as { course_slug: string; available_seats: number };
        if (row?.course_slug != null) setSeats(row.course_slug, row.available_seats);
      },
    )
    .subscribe();
}

export default function SeatCounter({ courseSlug, className }: Props) {
  const [seats, setLocalSeats] = useState<number | null>(
    seatCache[courseSlug] ?? null,
  );

  useEffect(() => {
    initRealtime();

    // subscribe to module cache updates for this slug
    seatListeners[courseSlug] ??= new Set();
    const listener = (n: number) => setLocalSeats(n);
    seatListeners[courseSlug].add(listener);

    let active = true;

    const fetchSeats = async () => {
      const { data, error } = await supabase
        .from("course_seats")
        .select("available_seats")
        .eq("course_slug", courseSlug)
        .maybeSingle();
      if (!active || error || !data) return;
      setSeats(courseSlug, data.available_seats);
    };

    fetchSeats();
    const interval = setInterval(fetchSeats, 30000);

    return () => {
      active = false;
      clearInterval(interval);
      seatListeners[courseSlug]?.delete(listener);
    };
  }, [courseSlug]);

  // Reserve consistent height to avoid layout shift
  const base =
    "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md min-h-[32px] transition-colors";

  if (seats === null) {
    return (
      <div
        className={cn(
          base,
          "bg-white/40 dark:bg-white/5 border border-white/30 text-muted-foreground shadow-[0_8px_24px_-8px_hsl(var(--navy)/0.25)]",
          className,
        )}
        aria-busy="true"
      >
        <span className="h-2 w-2 rounded-full bg-muted-foreground/40 animate-pulse" />
        <span className="opacity-70">Cargando lugares…</span>
      </div>
    );
  }

  if (seats <= 0) {
    return (
      <div
        className={cn(
          base,
          "bg-muted/70 border border-border text-muted-foreground shadow-[0_8px_24px_-8px_hsl(var(--navy)/0.25)]",
          className,
        )}
        role="status"
      >
        <Ban size={14} />
        <span>Agotado</span>
      </div>
    );
  }

  if (seats <= 5) {
    return (
      <div
        className={cn(
          base,
          "bg-primary/10 border border-primary/40 text-primary animate-pulse-glow",
          className,
        )}
        role="status"
        aria-live="polite"
      >
        <AlertTriangle size={14} />
        <span>Solo quedan {seats} lugares</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        base,
        "bg-white/50 dark:bg-white/5 border border-white/40 text-navy dark:text-foreground shadow-[0_8px_24px_-8px_hsl(var(--navy)/0.3)]",
        className,
      )}
    >
      <Users size={14} className="text-navy/70 dark:text-foreground/70" />
      <span>{seats} lugares disponibles</span>
    </div>
  );
}

export function useSeats(courseSlug: string) {
  const [seats, setLocalSeats] = useState<number | null>(
    seatCache[courseSlug] ?? null,
  );
  useEffect(() => {
    initRealtime();
    seatListeners[courseSlug] ??= new Set();
    const listener = (n: number) => setLocalSeats(n);
    seatListeners[courseSlug].add(listener);

    let active = true;
    const run = async () => {
      const { data } = await supabase
        .from("course_seats")
        .select("available_seats")
        .eq("course_slug", courseSlug)
        .maybeSingle();
      if (active && data) setSeats(courseSlug, data.available_seats);
    };
    run();
    const interval = setInterval(run, 30000);
    return () => {
      active = false;
      clearInterval(interval);
      seatListeners[courseSlug]?.delete(listener);
    };
  }, [courseSlug]);
  return seats;
}
