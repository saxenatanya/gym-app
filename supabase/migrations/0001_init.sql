-- FORMA initial schema. Run in Supabase SQL editor (or via supabase CLI).

create type level as enum ('beginner', 'intermediate', 'advanced');
create type track as enum ('women', 'men', 'unisex');
create type equipment as enum ('machine', 'none', 'dumbbell', 'band', 'bodyweight');

create table exercises (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  muscle_group text not null,
  equipment equipment not null,
  level level not null default 'beginner',
  instructions text,
  video_url text,
  -- when set, this exercise is the no-machine alternate of another
  alternate_of uuid references exercises(id) on delete set null,
  source text,            -- dataset / licence note
  created_at timestamptz not null default now()
);
create index on exercises (alternate_of);

create table programs (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  level level not null,
  track track not null default 'unisex',
  weeks int not null default 4,
  created_at timestamptz not null default now()
);

create table workouts (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references programs(id) on delete cascade,
  day_index int not null,
  title text not null
);

create table workout_exercises (
  id uuid primary key default gen_random_uuid(),
  workout_id uuid not null references workouts(id) on delete cascade,
  exercise_id uuid not null references exercises(id),
  position int not null,
  sets int not null default 3,
  reps int,
  seconds int,
  rest_seconds int not null default 60
);

create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  track track not null default 'unisex',
  level level not null default 'beginner',
  goal text,
  has_machines boolean not null default true,
  created_at timestamptz not null default now()
);

create table workout_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  workout_id uuid references workouts(id) on delete set null,
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  source text not null default 'app'   -- app | health_connect | apple_health | garmin | coros
);
create index on workout_logs (user_id, started_at desc);

create table set_logs (
  id uuid primary key default gen_random_uuid(),
  log_id uuid not null references workout_logs(id) on delete cascade,
  exercise_id uuid not null references exercises(id),
  set_index int not null,
  reps int,
  weight_kg numeric,
  seconds int
);

-- Row-level security: content is readable by signed-in users; personal data only by its owner.
alter table exercises         enable row level security;
alter table programs          enable row level security;
alter table workouts          enable row level security;
alter table workout_exercises enable row level security;
alter table profiles          enable row level security;
alter table workout_logs      enable row level security;
alter table set_logs          enable row level security;

create policy "content readable" on exercises         for select to authenticated using (true);
create policy "content readable" on programs          for select to authenticated using (true);
create policy "content readable" on workouts          for select to authenticated using (true);
create policy "content readable" on workout_exercises for select to authenticated using (true);

create policy "own profile" on profiles for all to authenticated
  using (id = auth.uid()) with check (id = auth.uid());
create policy "own logs" on workout_logs for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own sets" on set_logs for all to authenticated
  using (exists (select 1 from workout_logs l where l.id = log_id and l.user_id = auth.uid()))
  with check (exists (select 1 from workout_logs l where l.id = log_id and l.user_id = auth.uid()));

-- Create a profile automatically when a user signs up.
create function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id) values (new.id);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function handle_new_user();
