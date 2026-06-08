
DO $$ BEGIN
  CREATE TYPE public.suit_status AS ENUM ('registered','tailoring','shrinking','finishing','ready_for_pickup');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

CREATE TABLE IF NOT EXISTS public.suits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_phone text NOT NULL,
  order_date timestamptz NOT NULL DEFAULT now(),
  barcode_value text NOT NULL UNIQUE DEFAULT ('SUIT-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,8))),
  current_status public.suit_status NOT NULL DEFAULT 'tailoring',
  estimated_completion timestamptz NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.suits TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.suits TO authenticated;
GRANT ALL ON public.suits TO service_role;

ALTER TABLE public.suits ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read suits for tracking" ON public.suits;
CREATE POLICY "Public can read suits for tracking" ON public.suits FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admins manage suits" ON public.suits;
CREATE POLICY "Admins manage suits" ON public.suits FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

DROP TRIGGER IF EXISTS suits_set_updated_at ON public.suits;
CREATE TRIGGER suits_set_updated_at BEFORE UPDATE ON public.suits FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
