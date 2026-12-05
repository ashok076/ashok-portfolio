-- Run this in Supabase Dashboard > SQL Editor > New query
create table if not exists visits (
  id bigint generated always as identity primary key,
  created_at timestamptz default now(),
  ip text, user_agent text, referrer text, page text,
  language text, screen text, name text, email text
);
create table if not exists messages (
  id bigint generated always as identity primary key,
  created_at timestamptz default now(),
  name text, email text, message text, ip text
);
alter table visits enable row level security;
alter table messages enable row level security;
-- Anyone can insert a visit/message, only YOU can read (via anon key + policy below for demo, tighten in prod with service_role on server)
create policy "public insert visits" on visits for insert with check (true);
create policy "public insert messages" on messages for insert with check (true);
create policy "public read visits" on visits for select using (true);
create policy "public read messages" on messages for select using (true);
-- Realtime: Dashboard > Database > Replication > enable visits + messages
