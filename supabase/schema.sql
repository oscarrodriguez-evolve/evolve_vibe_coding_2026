create table if not exists public.curso (
  id bigint primary key,
  titulo text not null,
  descripcion text not null
);

create table if not exists public.estudiante (
  id bigint primary key,
  nombre text not null,
  email text not null unique,
  fecha_inscripcion date not null
);

create table if not exists public.modulo (
  id bigint primary key,
  titulo text not null,
  descripcion text not null,
  id_curso bigint not null references public.curso (id) on delete cascade
);

create table if not exists public.estudiante_califica_modulo (
  puntuacion integer not null check (puntuacion between 0 and 10),
  comentario text not null,
  id_estudiante bigint not null references public.estudiante (id) on delete cascade,
  id_modulo bigint not null references public.modulo (id) on delete cascade,
  primary key (id_estudiante, id_modulo)
);

create table if not exists public.estudiante_registra_curso (
  id_curso bigint not null references public.curso (id) on delete cascade,
  id_estudiante bigint not null references public.estudiante (id) on delete cascade,
  primary key (id_curso, id_estudiante)
);
