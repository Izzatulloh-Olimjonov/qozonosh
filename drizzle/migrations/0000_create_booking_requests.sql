CREATE TABLE public.booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  phone text NOT NULL,
  branch_id text NOT NULL,
  visit_date date NOT NULL,
  visit_time text NOT NULL,
  guests integer NOT NULL,
  note text NOT NULL DEFAULT ''
);
CREATE INDEX booking_requests_created_at_idx ON public.booking_requests (created_at DESC);
GRANT ALL ON public.booking_requests TO service_role;
ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;