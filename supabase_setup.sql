-- ============================================================
-- SkillSetupIndia · Supabase Full Database Schema
-- Paste this entire script into:
--   Supabase Dashboard → SQL Editor → New Query → Run
-- Project ID: pphipsxyafgpsblvwttj
-- ============================================================

-- Enable pgcrypto for UUID & cryptographic hashing
create extension if not exists "pgcrypto";

-- ============================================================
-- 1. AISHE INSTITUTIONS DIRECTORY (National Colleges & Universities)
-- ============================================================
create table if not exists public.institutions (
  aishe_code      text primary key,
  name            text not null,
  type            text,
  state           text not null,
  district        text,
  official_email  text,
  nodal_phone     text,
  website         text,
  created_at      timestamptz default now()
);

alter table public.institutions enable row level security;
create policy "Public read institutions" on public.institutions for select using (true);
create policy "Authenticated insert institutions" on public.institutions for insert with check (auth.role() = 'authenticated' or auth.role() = 'anon');
create policy "Authenticated update institutions" on public.institutions for update using (true);

-- ============================================================
-- 2. MCA COMPANIES DIRECTORY (CIN, PAN & TIN Registry)
-- ============================================================
create table if not exists public.companies (
  id                uuid primary key default gen_random_uuid(),
  cin               text unique,
  pan               text,
  tin               text,
  company_name      text not null,
  website           text,
  contact_email     text,
  contact_phone     text,
  sector            text,
  registered_office text,
  added_by          uuid references auth.users(id) on delete set null,
  created_at        timestamptz default now()
);

alter table public.companies enable row level security;
create policy "Public read companies" on public.companies for select using (true);
create policy "Allow insert companies" on public.companies for insert with check (true);
create policy "Allow update companies" on public.companies for update using (true);

-- ============================================================
-- 3. MASTER USER PROFILES
-- ============================================================
create table if not exists public.profiles (
  id                uuid references auth.users(id) on delete cascade primary key,
  role              text not null check (role in ('Student','Academician','Industry','Institution Admin')),
  name              text not null,
  email             text not null,
  mobile            text,
  avatar_url        text,
  created_at        timestamptz default now(),
  updated_at        timestamptz default now()
);

alter table public.profiles enable row level security;
create policy "Users read own profile" on public.profiles for select using (true);
create policy "Users insert own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id);

-- ============================================================
-- 4. STUDENT PROFILES
-- ============================================================
create table if not exists public.student_profiles (
  id                uuid references auth.users(id) on delete cascade primary key,
  name              text not null,
  email             text not null,
  mobile            text,
  aishe_code        text references public.institutions(aishe_code) on delete set null,
  institution_name  text,
  aadhaar_last4     text,
  degree            text,
  department        text,
  graduation_year   integer,
  cgpa              numeric(3,1),
  skills            text[],
  assessment_done   boolean default false,
  skill_score       integer default 0,
  created_at        timestamptz default now(),
  updated_at        timestamptz default now()
);

alter table public.student_profiles enable row level security;
create policy "Public read student profiles" on public.student_profiles for select using (true);
create policy "Users insert student profile" on public.student_profiles for insert with check (auth.uid() = id);
create policy "Users update student profile" on public.student_profiles for update using (auth.uid() = id);

-- ============================================================
-- 5. ACADEMICIAN PROFILES (with PDF ID card link)
-- ============================================================
create table if not exists public.academician_profiles (
  id                  uuid references auth.users(id) on delete cascade primary key,
  name                text not null,
  email               text not null,
  mobile              text,
  aishe_code          text references public.institutions(aishe_code) on delete set null,
  institution_name    text,
  aadhaar_last4       text,
  department          text,
  designation         text,
  id_card_pdf_url     text,
  verification_status text default 'pending' check (verification_status in ('pending','verified','rejected')),
  research_areas      text[],
  created_at          timestamptz default now(),
  updated_at          timestamptz default now()
);

alter table public.academician_profiles enable row level security;
create policy "Public read academician profiles" on public.academician_profiles for select using (true);
create policy "Users insert academician profile" on public.academician_profiles for insert with check (auth.uid() = id);
create policy "Users update academician profile" on public.academician_profiles for update using (auth.uid() = id);

-- ============================================================
-- 6. INDUSTRY PROFILES (Recruiters)
-- ============================================================
create table if not exists public.industry_profiles (
  id                  uuid references auth.users(id) on delete cascade primary key,
  company_name        text not null,
  cin_pan_tin         text,
  email               text not null,
  website             text,
  sector              text,
  contact_person      text,
  verified            boolean default true,
  created_at          timestamptz default now(),
  updated_at          timestamptz default now()
);

alter table public.industry_profiles enable row level security;
create policy "Public read industry profiles" on public.industry_profiles for select using (true);
create policy "Users insert industry profile" on public.industry_profiles for insert with check (auth.uid() = id);
create policy "Users update industry profile" on public.industry_profiles for update using (auth.uid() = id);

-- ============================================================
-- 7. INSTITUTION ADMIN PROFILES
-- ============================================================
create table if not exists public.institution_profiles (
  id                  uuid references auth.users(id) on delete cascade primary key,
  institution_name    text not null,
  aishe_code          text references public.institutions(aishe_code) on delete set null,
  email               text not null,
  nodal_officer       text,
  phone               text,
  created_at          timestamptz default now(),
  updated_at          timestamptz default now()
);

alter table public.institution_profiles enable row level security;
create policy "Public read institution profiles" on public.institution_profiles for select using (true);
create policy "Users insert institution profile" on public.institution_profiles for insert with check (auth.uid() = id);
create policy "Users update institution profile" on public.institution_profiles for update using (auth.uid() = id);

-- ============================================================
-- 8. AADHAAR HASH REGISTRY (1 Account per Aadhaar enforcement)
-- ============================================================
create table if not exists public.aadhaar_registry (
  aadhaar_hash text primary key,
  user_id      uuid references auth.users(id) on delete cascade,
  role         text not null,
  created_at   timestamptz default now()
);

alter table public.aadhaar_registry enable row level security;
create policy "Allow read aadhaar hash" on public.aadhaar_registry for select using (true);
create policy "Allow insert aadhaar hash" on public.aadhaar_registry for insert with check (true);

-- ============================================================
-- 9. INTERNSHIPS, JOBS, APPLICATIONS & ASSESSMENTS
-- ============================================================
create table if not exists public.internships (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  company_id  uuid references public.companies(id) on delete cascade,
  company     text,
  location    text,
  stipend     text,
  duration    text,
  skills      text[],
  match       integer default 0,
  deadline    text,
  tag         text,
  active      boolean default true,
  created_at  timestamptz default now()
);

alter table public.internships enable row level security;
create policy "Public view internships" on public.internships for select using (true);
create policy "Allow insert internships" on public.internships for insert with check (true);

create table if not exists public.jobs (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  company_id  uuid references public.companies(id) on delete cascade,
  company     text,
  location    text,
  salary      text,
  ctc         text,
  skills      text[],
  match       integer default 0,
  deadline    text,
  eligibility text[],
  active      boolean default true,
  created_at  timestamptz default now()
);

alter table public.jobs enable row level security;
create policy "Public view jobs" on public.jobs for select using (true);
create policy "Allow insert jobs" on public.jobs for insert with check (true);

create table if not exists public.applications (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references auth.users(id) on delete cascade,
  type        text not null check (type in ('internship','job')),
  target_id   uuid,
  title       text,
  company     text,
  status      integer default 0,
  resume_url  text,
  cover_letter text,
  applied_at  timestamptz default now()
);

alter table public.applications enable row level security;
create policy "Users view own applications" on public.applications for select using (auth.uid() = user_id);
create policy "Users insert own applications" on public.applications for insert with check (auth.uid() = user_id);

create table if not exists public.assessments (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid references auth.users(id) on delete cascade,
  scores          jsonb,
  total_score     integer,
  total_questions integer,
  answers         jsonb,
  completed_at    timestamptz default now()
);

alter table public.assessments enable row level security;
create policy "Users view own assessments" on public.assessments for select using (auth.uid() = user_id);
create policy "Users insert own assessments" on public.assessments for insert with check (auth.uid() = user_id);

-- ============================================================
-- 10. SUPABASE STORAGE BUCKETS
-- ============================================================
-- Academician ID card PDFs
insert into storage.buckets (id, name, public)
  values ('academician-docs', 'academician-docs', true)
  on conflict (id) do nothing;

create policy "Public read academician docs"
  on storage.objects for select using (bucket_id = 'academician-docs');

create policy "Allow upload academician docs"
  on storage.objects for insert with check (bucket_id = 'academician-docs');

-- Student Resumes
insert into storage.buckets (id, name, public)
  values ('resumes', 'resumes', true)
  on conflict (id) do nothing;

create policy "Allow upload resumes"
  on storage.objects for insert with check (bucket_id = 'resumes');

create policy "Public read resumes"
  on storage.objects for select using (bucket_id = 'resumes');
