
-- Khata (ledger) table for admin bookkeeping
CREATE TABLE public.khata_entries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  entry_date DATE NOT NULL DEFAULT CURRENT_DATE,
  party_name TEXT NOT NULL,
  party_phone TEXT,
  description TEXT,
  entry_type TEXT NOT NULL CHECK (entry_type IN ('debit','credit')),
  amount NUMERIC(12,2) NOT NULL DEFAULT 0,
  balance NUMERIC(12,2) NOT NULL DEFAULT 0,
  notes TEXT,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.khata_entries TO authenticated;
GRANT ALL ON public.khata_entries TO service_role;

ALTER TABLE public.khata_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins manage khata" ON public.khata_entries
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE TRIGGER set_khata_updated BEFORE UPDATE ON public.khata_entries
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Helper: promote a user to admin by their email (admin-only)
CREATE OR REPLACE FUNCTION public.admin_promote_user_by_email(_email TEXT)
RETURNS TABLE(user_id UUID, email TEXT, promoted BOOLEAN)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  target_id UUID;
  target_email TEXT;
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin'::app_role) THEN
    RAISE EXCEPTION 'Only admins may promote users';
  END IF;

  SELECT id, u.email INTO target_id, target_email
  FROM auth.users u
  WHERE lower(u.email) = lower(_email)
  LIMIT 1;

  IF target_id IS NULL THEN
    RAISE EXCEPTION 'No user found with email %', _email;
  END IF;

  INSERT INTO public.user_roles(user_id, role)
  VALUES (target_id, 'admin')
  ON CONFLICT (user_id, role) DO NOTHING;

  RETURN QUERY SELECT target_id, target_email, TRUE;
END;
$$;

-- Helper: demote (remove admin role) by user_id (admin-only, cannot demote self)
CREATE OR REPLACE FUNCTION public.admin_demote_user(_user_id UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin'::app_role) THEN
    RAISE EXCEPTION 'Only admins may demote users';
  END IF;
  IF _user_id = auth.uid() THEN
    RAISE EXCEPTION 'You cannot remove your own admin role';
  END IF;

  DELETE FROM public.user_roles
   WHERE user_id = _user_id AND role = 'admin';

  RETURN TRUE;
END;
$$;

-- Helper: list all admins with email (admin-only)
CREATE OR REPLACE FUNCTION public.admin_list_admins()
RETURNS TABLE(user_id UUID, email TEXT, granted_at TIMESTAMPTZ)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.has_role(auth.uid(), 'admin'::app_role) THEN
    RAISE EXCEPTION 'Only admins may list admins';
  END IF;

  RETURN QUERY
  SELECT ur.user_id, u.email, ur.created_at
  FROM public.user_roles ur
  JOIN auth.users u ON u.id = ur.user_id
  WHERE ur.role = 'admin'
  ORDER BY ur.created_at DESC;
END;
$$;
