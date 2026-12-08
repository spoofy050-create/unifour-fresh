-- Unifour Fresh: run this once in your Supabase project (SQL Editor > New query > paste > Run).

-- 1. Each signed-in person's run, shopping lists, notes and added places.
create table if not exists public.user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
alter table public.user_data enable row level security;
create policy "own data: read"   on public.user_data for select using (auth.uid() = user_id);
create policy "own data: insert" on public.user_data for insert with check (auth.uid() = user_id);
create policy "own data: update" on public.user_data for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 2. Reviews: anyone can read, signed-in people write one per place. Set hidden = true to take one down.
create table if not exists public.reviews (
  place_id text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  name text check (char_length(name) <= 40),
  body text check (char_length(body) <= 600),
  hidden boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (place_id, user_id)
);
alter table public.reviews enable row level security;
create policy "reviews: read visible" on public.reviews for select using (hidden = false or auth.uid() = user_id);
create policy "reviews: insert own"   on public.reviews for insert with check (auth.uid() = user_id and hidden = false);
create policy "reviews: update own"   on public.reviews for update using (auth.uid() = user_id) with check (auth.uid() = user_id and hidden = false);
create policy "reviews: delete own"   on public.reviews for delete using (auth.uid() = user_id);

-- 3. Corrections people send from a farm page. Only you can read them (Table Editor > suggestions).
create table if not exists public.suggestions (
  id bigint generated always as identity primary key,
  place_id text not null,
  place_name text,
  body text not null check (char_length(body) <= 1000),
  user_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
alter table public.suggestions enable row level security;
create policy "suggestions: anyone can send" on public.suggestions for insert with check (user_id is null or auth.uid() = user_id);
