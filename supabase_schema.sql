-- Script de Inicialización de Base de Datos para Walther-Jowhalth Ecosystem
-- Ejecutar este script en el SQL Editor de tu panel de Supabase.

-- Habilitar extensiones necesarias
create extension if not exists "uuid-ossp";

-- =========================================================================
-- 1. TABLA: Contenido General del CMS (Páginas del Portal)
-- =========================================================================
create table if not exists public.cms_content (
    id text primary key, -- ej: 'home_data', 'about_data', 'blog_data', 'education_data'
    content jsonb not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS (Row Level Security)
alter table public.cms_content enable row level security;

-- Políticas de RLS
create policy "Permitir lectura pública de contenido CMS" 
    on public.cms_content for select using (true);

create policy "Permitir escritura total solo a administradores" 
    on public.cms_content for all using (auth.role() = 'service_role');

-- Insertar valores iniciales si no existen
insert into public.cms_content (id, content) values 
('home_data', '{"heroTitle": "Walther", "heroHighlight": "Parrado", "heroDesc": "Soy Ingeniero Electrónico, Doctor en Gerencia Educativa, y Consultor Institucional con más de 22 años de experiencia.", "phone": "+57 313 329 6509", "location": "WeWork Calle 81 (Calle 81 #11-08)"}')
on conflict (id) do nothing;

insert into public.cms_content (id, content) values 
('about_data', '{"bio1": "Soy José Walther Parrado Corredor, profesional en Ingeniería Electrónica con título de Doctor en Gerencia Educativa...", "bio2": "Desde junio de 2004, me desempeño como Director General de FUNDETEC...", "awards": []}')
on conflict (id) do nothing;


-- =========================================================================
-- 2. TABLA: Episodios de Podcast
-- =========================================================================
create table if not exists public.episodes (
    id uuid default gen_random_uuid() primary key,
    title text not null,
    description text,
    category text default 'Liderazgo Educativo',
    audio_url text not null,
    duration text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.episodes enable row level security;

create policy "Permitir lectura pública de episodios" 
    on public.episodes for select using (true);

create policy "Permitir control de episodios solo a administradores" 
    on public.episodes for all using (auth.role() = 'service_role');


-- =========================================================================
-- 3. TABLA: Citas Agendadas
-- =========================================================================
create table if not exists public.appointments (
    id uuid default gen_random_uuid() primary key,
    client_name text not null,
    client_email text not null,
    client_phone text,
    appointment_date timestamp with time zone not null,
    reason text,
    status text default 'Pendiente', -- 'Confirmada', 'Pendiente', 'Cancelada'
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.appointments enable row level security;

create policy "Permitir agendamiento público" 
    on public.appointments for insert with check (true);

create policy "Permitir control de citas solo a administradores" 
    on public.appointments for all using (auth.role() = 'service_role');


-- =========================================================================
-- 4. TABLA: Envío de Formularios de Contacto / Registro
-- =========================================================================
create table if not exists public.form_submissions (
    id uuid default gen_random_uuid() primary key,
    name text not null,
    email text not null,
    message text not null,
    form_type text default 'Contacto', -- 'Contacto', 'Solicitud', 'Inscripcion'
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.form_submissions enable row level security;

create policy "Permitir envío público de formularios" 
    on public.form_submissions for insert with check (true);

create policy "Permitir lectura de formularios solo a administradores" 
    on public.form_submissions for all using (auth.role() = 'service_role');
