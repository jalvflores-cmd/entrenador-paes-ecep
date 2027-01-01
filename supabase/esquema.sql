-- ════════════════════════════════════════════════════════════════════
-- Entrenador PAES-ECEP · base de datos en Supabase
-- Pegar completo en Supabase → SQL Editor → New query → Run.
-- Se puede volver a ejecutar sin perder datos (crea solo lo que falta y
-- reemplaza funciones y permisos).
--
-- Qué guarda:
--   cuentas        nombre y rol (estudiante o profesor) de cada usuario
--   progreso       el avance completo de cada usuario (JSON) y un resumen
--   cursos         cursos creados por profesores, con un código para unirse
--   inscripciones  qué estudiante está en qué curso
--
-- Permisos (Row Level Security):
--   · Cada persona lee y escribe solo su propia cuenta y su propio avance.
--   · Un profesor lee la cuenta y el avance de los estudiantes inscritos en
--     sus cursos, nada más.
--   · Un estudiante se une a un curso solo con el código que le da el profesor.
-- ════════════════════════════════════════════════════════════════════

create table if not exists public.cuentas (
  id uuid primary key references auth.users (id) on delete cascade,
  nombre text not null check (char_length(nombre) between 1 and 80),
  rol text not null default 'estudiante' check (rol in ('estudiante', 'profesor')),
  creado timestamptz not null default now()
);

create table if not exists public.progreso (
  usuario uuid primary key references auth.users (id) on delete cascade,
  estado jsonb not null default '{}'::jsonb,
  resumen jsonb not null default '{}'::jsonb,
  actualizado timestamptz not null default now()
);

create table if not exists public.cursos (
  id uuid primary key default gen_random_uuid(),
  profesor uuid not null default auth.uid() references auth.users (id) on delete cascade,
  nombre text not null check (char_length(nombre) between 1 and 80),
  tipo text not null default 'paes' check (tipo in ('paes', 'ecep')),
  codigo text not null unique default upper(substr(md5(gen_random_uuid()::text), 1, 6)),
  creado timestamptz not null default now()
);

create table if not exists public.inscripciones (
  curso uuid not null references public.cursos (id) on delete cascade,
  estudiante uuid not null references auth.users (id) on delete cascade,
  creado timestamptz not null default now(),
  primary key (curso, estudiante)
);

-- Límite de tamaño del avance (evita abusos): 2 MB por usuario
alter table public.progreso drop constraint if exists progreso_tamano;
alter table public.progreso add constraint progreso_tamano check (pg_column_size(estado) < 2000000);

-- ── Cuenta creada automáticamente al registrarse (nombre y rol vienen del formulario) ──
create or replace function public.crear_cuenta()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.cuentas (id, nombre, rol)
  values (
    new.id,
    left(coalesce(nullif(trim(new.raw_user_meta_data ->> 'nombre'), ''), split_part(new.email, '@', 1)), 80),
    case when new.raw_user_meta_data ->> 'rol' = 'profesor' then 'profesor' else 'estudiante' end
  )
  on conflict (id) do nothing;
  return new;
end $$;

drop trigger if exists al_crear_usuario on auth.users;
create trigger al_crear_usuario after insert on auth.users
  for each row execute function public.crear_cuenta();

-- ── Funciones de apoyo (security definer evita recursión entre permisos) ──
create or replace function public.es_profesor_de(est uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.inscripciones i join public.cursos c on c.id = i.curso
    where i.estudiante = est and c.profesor = auth.uid()
  );
$$;

create or replace function public.inscrito_en(cur uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.inscripciones where curso = cur and estudiante = auth.uid());
$$;

create or replace function public.dueno_de(cur uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.cursos where id = cur and profesor = auth.uid());
$$;

create or replace function public.soy_profesor()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.cuentas where id = auth.uid() and rol = 'profesor');
$$;

-- Un estudiante se une a un curso con su código. Devuelve el curso.
create or replace function public.unirse_curso(p_codigo text)
returns table (id uuid, nombre text, tipo text)
language plpgsql security definer set search_path = public as $$
declare c public.cursos;
begin
  if auth.uid() is null then raise exception 'Debes iniciar sesión'; end if;
  select * into c from public.cursos where codigo = upper(trim(p_codigo));
  if c.id is null then raise exception 'No existe un curso con ese código'; end if;
  insert into public.inscripciones (curso, estudiante) values (c.id, auth.uid()) on conflict do nothing;
  return query select c.id, c.nombre, c.tipo;
end $$;

revoke all on function public.unirse_curso(text) from public, anon;
grant execute on function public.unirse_curso(text) to authenticated;

-- ── Acceso de la API (explícito, por si el proyecto no lo da automáticamente) ──
-- Los usuarios sin sesión (anon) no tienen acceso; las filas que ve cada usuario las limita RLS.
grant usage on schema public to anon, authenticated;
revoke all on public.cuentas, public.progreso, public.cursos, public.inscripciones from anon;
grant select, insert, update, delete on public.progreso, public.cursos to authenticated;
grant select, delete on public.inscripciones to authenticated;
revoke insert, update on public.inscripciones from authenticated;
-- El rol (estudiante/profesor) se fija al crear la cuenta: solo se puede editar el nombre.
grant select on public.cuentas to authenticated;
revoke insert, update, delete on public.cuentas from anon, authenticated;
grant update (nombre) on public.cuentas to authenticated;
revoke all on function public.es_profesor_de(uuid), public.inscrito_en(uuid), public.dueno_de(uuid), public.soy_profesor() from public, anon;
grant execute on function public.es_profesor_de(uuid), public.inscrito_en(uuid), public.dueno_de(uuid), public.soy_profesor() to authenticated;

-- ── Row Level Security ──
alter table public.cuentas enable row level security;
alter table public.progreso enable row level security;
alter table public.cursos enable row level security;
alter table public.inscripciones enable row level security;

drop policy if exists "cuentas: ver la propia o de mis estudiantes" on public.cuentas;
create policy "cuentas: ver la propia o de mis estudiantes" on public.cuentas for select to authenticated
  using (id = auth.uid() or public.es_profesor_de(id));
drop policy if exists "cuentas: crear la propia" on public.cuentas;
create policy "cuentas: crear la propia" on public.cuentas for insert to authenticated
  with check (id = auth.uid());
drop policy if exists "cuentas: editar la propia" on public.cuentas;
create policy "cuentas: editar la propia" on public.cuentas for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "progreso: ver el propio o de mis estudiantes" on public.progreso;
create policy "progreso: ver el propio o de mis estudiantes" on public.progreso for select to authenticated
  using (usuario = auth.uid() or public.es_profesor_de(usuario));
drop policy if exists "progreso: crear el propio" on public.progreso;
create policy "progreso: crear el propio" on public.progreso for insert to authenticated
  with check (usuario = auth.uid());
drop policy if exists "progreso: editar el propio" on public.progreso;
create policy "progreso: editar el propio" on public.progreso for update to authenticated
  using (usuario = auth.uid()) with check (usuario = auth.uid());
drop policy if exists "progreso: borrar el propio" on public.progreso;
create policy "progreso: borrar el propio" on public.progreso for delete to authenticated
  using (usuario = auth.uid());

drop policy if exists "cursos: ver los míos o donde estoy inscrito" on public.cursos;
create policy "cursos: ver los míos o donde estoy inscrito" on public.cursos for select to authenticated
  using (profesor = auth.uid() or public.inscrito_en(id));
drop policy if exists "cursos: crear (solo profesores)" on public.cursos;
create policy "cursos: crear (solo profesores)" on public.cursos for insert to authenticated
  with check (profesor = auth.uid() and public.soy_profesor());
drop policy if exists "cursos: editar los míos" on public.cursos;
create policy "cursos: editar los míos" on public.cursos for update to authenticated
  using (profesor = auth.uid()) with check (profesor = auth.uid());
drop policy if exists "cursos: borrar los míos" on public.cursos;
create policy "cursos: borrar los míos" on public.cursos for delete to authenticated
  using (profesor = auth.uid());

drop policy if exists "inscripciones: ver las mías o de mis cursos" on public.inscripciones;
create policy "inscripciones: ver las mías o de mis cursos" on public.inscripciones for select to authenticated
  using (estudiante = auth.uid() or public.dueno_de(curso));
drop policy if exists "inscripciones: salir o quitar de mi curso" on public.inscripciones;
create policy "inscripciones: salir o quitar de mi curso" on public.inscripciones for delete to authenticated
  using (estudiante = auth.uid() or public.dueno_de(curso));
-- No hay política de insert: la única forma de inscribirse es unirse_curso(código).

-- Latido: lo llama el workflow .github/workflows/latido-supabase.yml cada 3 horas para que
-- Supabase (plan gratuito) no pause el proyecto por inactividad. No lee ni escribe datos.
create or replace function public.latido() returns text
  language sql stable as $$ select 'ok'::text $$;
revoke all on function public.latido() from public;
grant execute on function public.latido() to anon, authenticated;
