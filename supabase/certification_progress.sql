-- Avance de cada persona en cada certificación.
-- Ejecutar una vez en el SQL editor de Supabase. El sitio no tiene clave de servicio.

create table if not exists public.certification_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  course_slug text not null,
  progress jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, course_slug)
);

alter table public.certification_progress enable row level security;

grant select, insert, update on public.certification_progress to authenticated;

drop policy if exists "El avance solo lo lee su titular" on public.certification_progress;
drop policy if exists "El avance solo lo crea su titular" on public.certification_progress;
drop policy if exists "El avance solo lo actualiza su titular" on public.certification_progress;

create policy "El avance solo lo lee su titular"
  on public.certification_progress
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy "El avance solo lo crea su titular"
  on public.certification_progress
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "El avance solo lo actualiza su titular"
  on public.certification_progress
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
