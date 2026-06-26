-- Categories ---------------------------------------------------------------
create table if not exists categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  icon text,
  display_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- Products -------------------------------------------------------------------
create type availability_status as enum (
  'in_stock', 'low_stock', 'out_of_stock', 'preorder', 'discontinued'
);

create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  sku text not null unique,
  slug text not null unique,
  name text not null,
  category_id uuid not null references categories(id) on delete restrict,
  short_description text,
  description text,
  features jsonb not null default '[]'::jsonb,
  specifications jsonb not null default '{}'::jsonb,
  price numeric(12,2) not null check (price >= 0),
  currency text not null default 'KES',
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  availability_status availability_status not null default 'in_stock',
  is_featured boolean not null default false,
  is_active boolean not null default true,
  display_order integer not null default 0,
  meta_title text,
  meta_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_id_idx on products(category_id);
create index if not exists products_is_active_idx on products(is_active);
create index if not exists products_is_featured_idx on products(is_featured);

-- Product images --------------------------------------------------------------
create table if not exists product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products(id) on delete cascade,
  image_url text not null,
  alt_text text,
  display_order integer not null default 0,
  is_primary boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists product_images_product_id_idx on product_images(product_id);

-- Enquiries (contact + product enquiry leads) --------------------------------
create table if not exists enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  product_id uuid references products(id) on delete set null,
  message text not null,
  source text not null default 'website',
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- Keep updated_at current on products ----------------------------------------
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger products_set_updated_at
  before update on products
  for each row
  execute function set_updated_at();

-- Row Level Security -----------------------------------------------------------
alter table categories enable row level security;
alter table products enable row level security;
alter table product_images enable row level security;
alter table enquiries enable row level security;

-- Public (anon + authenticated) read access to categories
create policy "Public can read categories"
  on categories for select
  using (true);

-- Public read access to active products only (wholesale/cost price columns
-- intentionally do not exist in this table at all, see project README)
create policy "Public can read active products"
  on products for select
  using (is_active = true);

-- Public read access to images of active products
create policy "Public can read product images"
  on product_images for select
  using (
    exists (
      select 1 from products
      where products.id = product_images.product_id
      and products.is_active = true
    )
  );

-- Public can submit enquiries, but cannot read any enquiries back
create policy "Public can submit enquiries"
  on enquiries for insert
  with check (true);
