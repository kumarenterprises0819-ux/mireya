-- =====================================================================
-- Mireya database schema
-- Run this once in Supabase: Dashboard -> SQL Editor -> New query -> paste -> Run
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------- Products ----------
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  category text not null check (category in ('bras','bralettes','sets','bottoms','sleepwear','swim')),
  description text,
  details text[],                  -- bullet points shown on the product page
  price_cents integer not null check (price_cents >= 0),
  compare_at_cents integer,        -- original price, shows a strike-through when higher
  color text,
  images text[] not null default '{}',  -- public image URLs (Supabase Storage)
  featured boolean not null default false,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------- Variants (one row per size) ----------
create table if not exists variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  size text not null,
  sku text,
  stock integer not null default 0 check (stock >= 0),
  sort integer not null default 0,
  unique (product_id, size)
);
create index if not exists variants_product_idx on variants(product_id);

-- ---------- Orders ----------
create sequence if not exists order_number_seq start 1001;

create table if not exists orders (
  id uuid primary key default gen_random_uuid(),
  order_number integer not null default nextval('order_number_seq'),
  stripe_session_id text unique not null,
  stripe_payment_intent text,
  email text not null,
  customer_name text,
  phone text,
  shipping_address jsonb,
  subtotal_cents integer not null default 0,
  shipping_cents integer not null default 0,
  tax_cents integer not null default 0,
  discount_cents integer not null default 0,
  total_cents integer not null default 0,
  status text not null default 'paid' check (status in ('paid','fulfilled','refunded','cancelled')),
  tracking_number text,
  tracking_url text,
  notes text,
  created_at timestamptz not null default now()
);
create index if not exists orders_created_idx on orders(created_at desc);

create table if not exists order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references orders(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  variant_id uuid references variants(id) on delete set null,
  name text not null,
  size text not null,
  color text,
  qty integer not null check (qty > 0),
  unit_cents integer not null
);
create index if not exists order_items_order_idx on order_items(order_id);

-- ---------- Email list ----------
create table if not exists subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  source text,
  created_at timestamptz not null default now()
);

-- ---------- Stock helper used by the Stripe webhook ----------
create or replace function decrement_stock(p_variant_id uuid, p_qty integer)
returns void language sql security definer as $$
  update variants set stock = greatest(stock - p_qty, 0) where id = p_variant_id;
$$;

-- ---------- Security: the public key can only read active products ----------
alter table products enable row level security;
alter table variants enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table subscribers enable row level security;

drop policy if exists "public read active products" on products;
create policy "public read active products" on products
  for select using (active = true);

drop policy if exists "public read variants" on variants;
create policy "public read variants" on variants
  for select using (exists (select 1 from products p where p.id = product_id and p.active));

-- orders, order_items and subscribers have no public policies:
-- only the server (service role key) can read or write them.

-- ---------- Image storage bucket ----------
insert into storage.buckets (id, name, public)
values ('products', 'products', true)
on conflict (id) do nothing;

drop policy if exists "public read product images" on storage.objects;
create policy "public read product images" on storage.objects
  for select using (bucket_id = 'products');

-- =====================================================================
-- Sample products so the store isn't empty. Delete or edit from /admin.
-- =====================================================================
insert into products (slug, name, category, description, details, price_cents, compare_at_cents, color, featured) values
('soft-cup-bra-rosewood', 'Soft cup bra', 'bras', 'Wire-free support with a smooth, seamless cup that disappears under t-shirts. The band is wide and plush so it stays put all day.', array['88% nylon, 12% spandex','Adjustable straps, hook-and-eye back','Machine wash cold, lay flat to dry'], 4200, null, 'Rosewood', true),
('lace-bralette-ivory', 'Scalloped lace bralette', 'bralettes', 'Light stretch lace with a scalloped edge and a longline band. Unlined, with removable soft pads.', array['Stretch lace: 80% nylon, 20% spandex','Removable pads','Hand wash cold'], 3600, null, 'Ivory', true),
('lace-bralette-black', 'Scalloped lace bralette', 'bralettes', 'Light stretch lace with a scalloped edge and a longline band. Unlined, with removable soft pads.', array['Stretch lace: 80% nylon, 20% spandex','Removable pads','Hand wash cold'], 3600, null, 'Black', true),
('satin-set-plum', 'Satin bralette and short set', 'sets', 'Two pieces in a washed satin that feels like water. Pair with the matching short or wear the top with jeans.', array['100% polyester satin','Elastic waist short','Machine wash cold, gentle'], 6800, 7800, 'Plum', true),
('high-waist-brief-rosewood', 'High-waist brief', 'bottoms', 'Full coverage, smooth seams, a waistband that doesn''t roll. The brief you reach for first.', array['88% nylon, 12% spandex','Cotton gusset','Machine wash cold'], 1800, null, 'Rosewood', false),
('lace-thong-black', 'Lace thong', 'bottoms', 'The same scalloped lace as the bralette, cut low on the hip.', array['80% nylon, 20% spandex','Cotton gusset','Hand wash cold'], 1600, null, 'Black', false),
('sleep-slip-ivory', 'Satin sleep slip', 'sleepwear', 'A bias-cut slip with a lace neckline and adjustable straps. Sleep in it, or don''t.', array['100% polyester satin','Adjustable straps','Machine wash cold, gentle'], 5400, null, 'Ivory', true),
('cotton-sleep-set-rose', 'Soft cotton sleep set', 'sleepwear', 'A cami and short in brushed cotton jersey. The set you''ll live in on Sundays.', array['95% cotton, 5% spandex','Elastic waist short','Machine wash warm'], 4800, null, 'Dusty rose', false)
on conflict (slug) do nothing;

-- Sizes XS-3X for every sample product, 12 of each in stock.
insert into variants (product_id, size, stock, sort)
select p.id, s.size, 12, s.sort
from products p
cross join (values ('XS',1),('S',2),('M',3),('L',4),('XL',5),('2X',6),('3X',7)) as s(size, sort)
on conflict (product_id, size) do nothing;
