
CREATE TABLE public.course_seats (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  course_slug TEXT NOT NULL UNIQUE,
  total_seats INTEGER NOT NULL DEFAULT 25,
  available_seats INTEGER NOT NULL DEFAULT 25,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT ON public.course_seats TO anon;
GRANT SELECT ON public.course_seats TO authenticated;
GRANT ALL ON public.course_seats TO service_role;

ALTER TABLE public.course_seats ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view course seats"
ON public.course_seats FOR SELECT
USING (true);

ALTER TABLE public.course_seats REPLICA IDENTITY FULL;
ALTER PUBLICATION supabase_realtime ADD TABLE public.course_seats;

INSERT INTO public.course_seats (course_slug, total_seats, available_seats) VALUES
  ('level-1', 25, 25),
  ('avanzado-i', 25, 25),
  ('avanzado-ii', 25, 25);
