-- Tul Kul — Neon Postgres schema
-- Run once against your Neon database (see README-DB.md).
--
-- Note: no RLS policies here, unlike the previous Supabase setup. The database
-- is never reachable from the browser — every query goes through our own API
-- routes, which authorise via the session cookie before touching a table.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- users ----
create table if not exists users (
  id          uuid primary key default gen_random_uuid(),
  phone       text not null unique,          -- E.164, e.g. +919871376788
  name        text,
  created_at  timestamptz not null default now()
);

-- ------------------------------------------------------------ otp codes ----
-- Codes are stored hashed, never in plaintext.
create table if not exists otp_codes (
  id          uuid primary key default gen_random_uuid(),
  phone       text not null,
  code_hash   text not null,
  expires_at  timestamptz not null,
  attempts    integer not null default 0,
  consumed_at timestamptz,
  created_at  timestamptz not null default now()
);

create index if not exists otp_codes_phone_created_idx
  on otp_codes (phone, created_at desc);

-- -------------------------------------------------------------- sessions ---
-- Only the hash of the session token is stored, so a database leak cannot be
-- replayed as a login.
create table if not exists sessions (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references users(id) on delete cascade,
  token_hash  text not null unique,
  expires_at  timestamptz not null,
  created_at  timestamptz not null default now()
);

create index if not exists sessions_token_hash_idx on sessions (token_hash);
create index if not exists sessions_user_id_idx on sessions (user_id);

-- ---------------------------------------------------------------- orders ---
create table if not exists orders (
  id                  uuid primary key default gen_random_uuid(),
  user_id             uuid not null references users(id) on delete cascade,
  razorpay_order_id   text not null unique,
  razorpay_payment_id text,
  razorpay_signature  text,
  status              text not null default 'created'
                        check (status in ('created', 'paid', 'failed')),
  amount              integer not null,      -- paise
  currency            text not null default 'INR',
  shipping_name       text,
  shipping_address    text,
  shipping_city       text,
  shipping_state      text,
  shipping_pincode    text,
  created_at          timestamptz not null default now(),
  paid_at             timestamptz
);

create index if not exists orders_user_id_idx on orders (user_id);

-- ----------------------------------------------------------- order items ---
create table if not exists order_items (
  id            uuid primary key default gen_random_uuid(),
  order_id      uuid not null references orders(id) on delete cascade,
  product_slug  text not null,
  product_name  text not null,
  weight        text not null,
  unit_price    integer not null,            -- paise, per unit
  qty           integer not null
);

create index if not exists order_items_order_id_idx on order_items (order_id);
