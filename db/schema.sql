-- Forma alpha — PostgreSQL 15+
-- Il modello separa identità, capacità, contenuto canonico, composizione e delivery.

create extension if not exists pgcrypto;

create type learning_object_kind as enum (
  'micro_pill', 'lesson', 'module', 'path', 'course', 'program', 'academy',
  'scorm_package', 'live_session', 'assessment', 'activity'
);
create type object_status as enum ('draft', 'review', 'published', 'retired');
create type assignment_status as enum ('assigned', 'in_progress', 'completed', 'expired');

create table app_user (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  display_name text not null,
  created_at timestamptz not null default now()
);

-- I profili sono capacità assegnabili; non sono colonne booleane sull'utente.
create table profile (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  label text not null
);

create table organization (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  parent_id uuid references organization(id)
);

-- Una persona può avere N profili, anche limitati a una organization o a un'aula.
create table user_profile (
  user_id uuid not null references app_user(id) on delete cascade,
  profile_id uuid not null references profile(id) on delete cascade,
  organization_id uuid references organization(id) on delete cascade,
  context_type text not null default 'global',
  -- UUID nil identifica il contesto globale e mantiene valida la chiave composta.
  context_id uuid not null default '00000000-0000-0000-0000-000000000000',
  valid_from timestamptz not null default now(),
  valid_until timestamptz,
  primary key (user_id, profile_id, context_type, context_id),
  check (valid_until is null or valid_until > valid_from)
);

create table capability (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  description text not null
);
create table profile_capability (
  profile_id uuid not null references profile(id) on delete cascade,
  capability_id uuid not null references capability(id) on delete cascade,
  primary key (profile_id, capability_id)
);

-- Tutti i contenuti e contenitori condividono un'identità canonica.
create table learning_object (
  id uuid primary key default gen_random_uuid(),
  kind learning_object_kind not null,
  title text not null,
  description text not null default '',
  owner_id uuid not null references app_user(id),
  created_at timestamptz not null default now(),
  retired_at timestamptz
);

-- Le versioni rendono riproducibili corsi già assegnati.
create table learning_object_version (
  id uuid primary key default gen_random_uuid(),
  learning_object_id uuid not null references learning_object(id) on delete cascade,
  version integer not null,
  status object_status not null default 'draft',
  payload jsonb not null default '{}'::jsonb,
  duration_minutes integer check (duration_minutes >= 0),
  published_at timestamptz,
  unique (learning_object_id, version)
);

-- Un oggetto può comporne molti e può essere riutilizzato in molti genitori.
-- parent_version_id congela la struttura; child_version_id congela il contenuto.
create table object_composition (
  parent_version_id uuid not null references learning_object_version(id) on delete cascade,
  child_version_id uuid not null references learning_object_version(id),
  position integer not null check (position >= 0),
  required boolean not null default true,
  completion_rule jsonb not null default '{}'::jsonb,
  primary key (parent_version_id, child_version_id),
  unique (parent_version_id, position),
  check (parent_version_id <> child_version_id)
);

create table cohort (
  id uuid primary key default gen_random_uuid(),
  object_version_id uuid not null references learning_object_version(id),
  organization_id uuid references organization(id),
  title text not null,
  starts_at timestamptz,
  ends_at timestamptz,
  check (ends_at is null or starts_at is null or ends_at >= starts_at)
);

create table cohort_membership (
  cohort_id uuid not null references cohort(id) on delete cascade,
  user_id uuid not null references app_user(id) on delete cascade,
  participation_profile text not null check (participation_profile in ('learner','teacher','facilitator','observer')),
  primary key (cohort_id, user_id, participation_profile)
);

-- Chi assegna non deve essere il manager del destinatario: serve la capability.
create table assignment (
  id uuid primary key default gen_random_uuid(),
  object_version_id uuid not null references learning_object_version(id),
  assignee_user_id uuid references app_user(id),
  assignee_organization_id uuid references organization(id),
  assigned_by_user_id uuid not null references app_user(id),
  status assignment_status not null default 'assigned',
  due_at timestamptz,
  created_at timestamptz not null default now(),
  check ((assignee_user_id is null) <> (assignee_organization_id is null))
);

create table learning_event (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references assignment(id) on delete cascade,
  user_id uuid not null references app_user(id),
  object_version_id uuid not null references learning_object_version(id),
  event_type text not null,
  occurred_at timestamptz not null default now(),
  data jsonb not null default '{}'::jsonb
);

create index object_composition_child_idx on object_composition(child_version_id);
create index learning_event_assignment_time_idx on learning_event(assignment_id, occurred_at);
create index assignment_user_status_idx on assignment(assignee_user_id, status);

-- Impedisce cicli diretti o indiretti nella composizione prima di insert/update.
create function prevent_composition_cycle() returns trigger language plpgsql as $$
begin
  if exists (
    with recursive descendants(id) as (
      select child_version_id from object_composition where parent_version_id = new.child_version_id
      union
      select oc.child_version_id from object_composition oc join descendants d on oc.parent_version_id = d.id
    ) select 1 from descendants where id = new.parent_version_id
  ) then raise exception 'La composizione creerebbe un ciclo'; end if;
  return new;
end $$;
create trigger composition_no_cycles before insert or update on object_composition
for each row execute function prevent_composition_cycle();
