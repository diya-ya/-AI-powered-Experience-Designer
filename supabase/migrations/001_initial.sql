-- Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  display_name text,
  avatar_url text,
  favorite_vibes text[] default '{}',
  created_at timestamptz default now()
);

-- Generated experiences
create table if not exists public.experiences (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  vibe_tag text not null,
  parsed_context jsonb not null,
  experience jsonb not null,
  prompt_text text not null,
  created_at timestamptz default now()
);

-- Saved experiences (explicit saves)
create table if not exists public.saved_experiences (
  user_id uuid references auth.users on delete cascade not null,
  experience_id uuid references public.experiences on delete cascade not null,
  saved_at timestamptz default now(),
  primary key (user_id, experience_id)
);

-- Indexes
create index if not exists experiences_user_id_created_at_idx
  on public.experiences (user_id, created_at desc);

create index if not exists saved_experiences_user_id_idx
  on public.saved_experiences (user_id, saved_at desc);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- RLS
alter table public.profiles enable row level security;
alter table public.experiences enable row level security;
alter table public.saved_experiences enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can view own experiences"
  on public.experiences for select
  using (auth.uid() = user_id);

create policy "Users can insert own experiences"
  on public.experiences for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own experiences"
  on public.experiences for delete
  using (auth.uid() = user_id);

create policy "Users can view own saved experiences"
  on public.saved_experiences for select
  using (auth.uid() = user_id);

create policy "Users can save experiences"
  on public.saved_experiences for insert
  with check (auth.uid() = user_id);

create policy "Users can unsave experiences"
  on public.saved_experiences for delete
  using (auth.uid() = user_id);
