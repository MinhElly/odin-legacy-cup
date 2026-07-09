create extension if not exists "pgcrypto";

create table divisions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  code text not null unique,
  type text not null,
  display_order int default 0,
  created_at timestamp with time zone default now(),

  constraint divisions_type_check check (
    type in ('MENS_SINGLE', 'MENS_DOUBLE', 'MIXED_DOUBLE')
  )
);

create table participants (
  id uuid primary key default gen_random_uuid(),
  division_id uuid not null references divisions(id) on delete cascade,
  name text not null,
  phone text,
  email text,
  seed int,
  note text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table participant_members (
  id uuid primary key default gen_random_uuid(),
  participant_id uuid not null references participants(id) on delete cascade,
  full_name text not null,
  gender text,
  phone text,
  email text,
  member_order int default 1,
  created_at timestamp with time zone default now(),

  constraint participant_members_gender_check check (
    gender in ('MALE', 'FEMALE', 'OTHER')
  )
);

create table matches (
  id uuid primary key default gen_random_uuid(),
  division_id uuid not null references divisions(id) on delete cascade,
  match_code text not null unique,
  round_name text not null,
  participant_a_id uuid references participants(id) on delete set null,
  participant_b_id uuid references participants(id) on delete set null,
  scheduled_at timestamp with time zone,
  court text,
  status text not null default 'SCHEDULED',
  winner_participant_id uuid references participants(id) on delete set null,
  note text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now(),

  constraint matches_status_check check (
    status in ('SCHEDULED', 'LIVE', 'FINISHED', 'CANCELLED')
  )
);

create table match_scores (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references matches(id) on delete cascade,
  set_number int not null,
  participant_a_score int not null default 0,
  participant_b_score int not null default 0,
  created_at timestamp with time zone default now(),

  unique(match_id, set_number)
);

create table sponsors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  tier text not null,
  logo_url text,
  website_url text,
  display_order int default 0,
  created_at timestamp with time zone default now(),

  constraint sponsors_tier_check check (
    tier in ('GOLD', 'SILVER', 'MEDIA', 'ORGANIZER', 'OTHER')
  )
);

create table event_settings (
  id uuid primary key default gen_random_uuid(),
  event_name text not null default 'ODIN LEGACY CUP 2026',
  event_subtitle text not null default 'GIẢI PICKLEBALL SINH VIÊN HOLA TOUR',
  venue_name text default 'Sân ST One Pickleball',
  contact_name text default 'Bế Nguyễn Tùng',
  contact_phone text default '0815116181',
  contact_email text default 'hzang.4.7@gmail.com',
  registration_url text,
  fanpage_url text,
  updated_at timestamp with time zone default now()
);

create table admin_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'ADMIN',
  created_at timestamp with time zone default now(),

  constraint admin_profiles_role_check check (
    role in ('ADMIN', 'STAFF')
  )
);

alter table divisions enable row level security;
alter table participants enable row level security;
alter table participant_members enable row level security;
alter table matches enable row level security;
alter table match_scores enable row level security;
alter table sponsors enable row level security;
alter table event_settings enable row level security;
alter table admin_profiles enable row level security;

create policy "Public read divisions" on divisions for select using (true);
create policy "Public read participants" on participants for select using (true);
create policy "Public read participant members" on participant_members for select using (true);
create policy "Public read matches" on matches for select using (true);
create policy "Public read match scores" on match_scores for select using (true);
create policy "Public read sponsors" on sponsors for select using (true);
create policy "Public read event settings" on event_settings for select using (true);

