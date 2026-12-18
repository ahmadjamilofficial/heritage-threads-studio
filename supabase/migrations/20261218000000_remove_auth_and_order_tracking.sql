-- Orders are now handled directly by the customer through WhatsApp.
-- Remove legacy account, order-progress and suit-workflow storage.
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
DROP TABLE IF EXISTS public.order_items CASCADE;
DROP TABLE IF EXISTS public.orders CASCADE;
DROP TABLE IF EXISTS public.suits CASCADE;
DROP TABLE IF EXISTS public.user_roles CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;
DROP FUNCTION IF EXISTS public.handle_new_user() CASCADE;
DROP FUNCTION IF EXISTS public.assign_suit_barcode() CASCADE;
DROP FUNCTION IF EXISTS public.has_role(UUID, public.app_role) CASCADE;
DROP TYPE IF EXISTS public.order_phase CASCADE;
DROP TYPE IF EXISTS public.suit_status CASCADE;
DROP TYPE IF EXISTS public.app_role CASCADE;
