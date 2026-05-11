CREATE TYPE public.product_publish_status AS ENUM ('draft', 'published', 'scheduled');

ALTER TABLE public.products
  ADD COLUMN collection_name TEXT,
  ADD COLUMN sizes TEXT[] NOT NULL DEFAULT '{}',
  ADD COLUMN status public.product_publish_status NOT NULL DEFAULT 'draft';
