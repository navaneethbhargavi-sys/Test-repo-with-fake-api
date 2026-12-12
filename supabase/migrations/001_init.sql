create table public.profiles (
  id uuid primary key,
  email text,
  full_name text
);

create table public.orders (
  id uuid primary key,
  user_id uuid,
  amount numeric
);