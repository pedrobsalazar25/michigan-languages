
-- ============ ROLES ============
CREATE TYPE public.app_role AS ENUM ('admin');

CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);

GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role public.app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins manage roles"
  ON public.user_roles FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Allow first admin self-bootstrap: any authenticated user can insert an admin row
-- for themselves IFF no admin currently exists.
CREATE OR REPLACE FUNCTION public.no_admin_exists()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT NOT EXISTS (SELECT 1 FROM public.user_roles WHERE role = 'admin')
$$;

CREATE POLICY "Bootstrap first admin"
  ON public.user_roles FOR INSERT TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    AND role = 'admin'
    AND public.no_admin_exists()
  );

-- ============ REGISTRATIONS ============
CREATE TYPE public.registration_status AS ENUM ('pendiente', 'pagado');
CREATE TYPE public.payment_method AS ENUM ('pago_movil', 'transferencia', 'divisas', 'zelle');

CREATE TABLE public.registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_slug TEXT NOT NULL,
  course_title TEXT NOT NULL,
  nombre TEXT NOT NULL,
  telefono TEXT NOT NULL,
  horario TEXT NOT NULL,
  status public.registration_status NOT NULL DEFAULT 'pendiente',
  payment_method public.payment_method,
  payment_proof_path TEXT,
  notes TEXT,
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT INSERT ON public.registrations TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.registrations TO authenticated;
GRANT ALL ON public.registrations TO service_role;

ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create registrations"
  ON public.registrations FOR INSERT TO anon, authenticated
  WITH CHECK (
    char_length(nombre) BETWEEN 1 AND 100
    AND char_length(telefono) BETWEEN 7 AND 20
    AND char_length(horario) BETWEEN 1 AND 100
    AND char_length(course_slug) BETWEEN 1 AND 100
    AND status = 'pendiente'
    AND payment_method IS NULL
    AND payment_proof_path IS NULL
  );

CREATE POLICY "Admins view all registrations"
  ON public.registrations FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins update registrations"
  ON public.registrations FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins delete registrations"
  ON public.registrations FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- updated_at trigger
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;

CREATE TRIGGER trg_registrations_updated_at
  BEFORE UPDATE ON public.registrations
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Seat sync trigger
CREATE OR REPLACE FUNCTION public.sync_seats_on_registration()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF TG_OP = 'UPDATE' THEN
    IF OLD.status = 'pendiente' AND NEW.status = 'pagado' THEN
      UPDATE public.course_seats
        SET available_seats = GREATEST(available_seats - 1, 0), updated_at = now()
        WHERE course_slug = NEW.course_slug;
      NEW.paid_at = COALESCE(NEW.paid_at, now());
    ELSIF OLD.status = 'pagado' AND NEW.status = 'pendiente' THEN
      UPDATE public.course_seats
        SET available_seats = LEAST(available_seats + 1, total_seats), updated_at = now()
        WHERE course_slug = NEW.course_slug;
      NEW.paid_at = NULL;
    END IF;
  ELSIF TG_OP = 'DELETE' THEN
    IF OLD.status = 'pagado' THEN
      UPDATE public.course_seats
        SET available_seats = LEAST(available_seats + 1, total_seats), updated_at = now()
        WHERE course_slug = OLD.course_slug;
    END IF;
    RETURN OLD;
  END IF;
  RETURN NEW;
END; $$;

CREATE TRIGGER trg_registrations_seat_sync
  BEFORE UPDATE ON public.registrations
  FOR EACH ROW EXECUTE FUNCTION public.sync_seats_on_registration();

CREATE TRIGGER trg_registrations_seat_sync_del
  AFTER DELETE ON public.registrations
  FOR EACH ROW EXECUTE FUNCTION public.sync_seats_on_registration();

-- Realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.registrations;
ALTER TABLE public.registrations REPLICA IDENTITY FULL;

-- ============ STORAGE: private bucket for payment proofs ============
INSERT INTO storage.buckets (id, name, public) VALUES ('payment-proofs', 'payment-proofs', false)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Admins read payment proofs"
  ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'payment-proofs' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins upload payment proofs"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'payment-proofs' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins update payment proofs"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'payment-proofs' AND public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins delete payment proofs"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'payment-proofs' AND public.has_role(auth.uid(), 'admin'));
