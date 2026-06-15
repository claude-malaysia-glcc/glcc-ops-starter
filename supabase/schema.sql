-- ============================================================
-- GLCC STARTER — your "second brain". Paste this whole block into
-- the Supabase SQL Editor (your own project, free tier) and Run once.
-- ============================================================

-- 1) The universal second brain. One row = one thing you track.
create table if not exists records (
  id          bigint generated always as identity primary key,
  title       text        not null,                  -- "Acme Sdn Bhd", "Invoice #014", "Reel: 3 AI tips"
  status      text        not null default 'open',    -- open | pending | won | done | paid | lost (free text)
  amount      numeric     default 0,                  -- RM value if money-related, else 0
  category    text,                                   -- your bucket: "lead", "invoice", "post", "task"...
  due_date    date,                                   -- optional deadline
  notes       text,                                   -- free text
  created_at  timestamptz not null default now()
);

-- 2) Bot short-term memory (read/written by lib/bot-memory.ts).
create table if not exists bot_memory (
  chat_id     bigint      primary key,
  turns       jsonb       not null default '[]'::jsonb,
  updated_at  timestamptz not null default now()
);

-- Security: server-side only. No public/anon access.
-- Your Next.js server reads/writes with the SERVICE_ROLE key, which bypasses RLS.
alter table records    enable row level security;
alter table bot_memory enable row level security;

-- ⚠️ The SERVICE_ROLE key reads/writes your ENTIRE database and IGNORES these
--    rules. Keep it ONLY in your gitignored .env and Vercel server env. Never
--    put it in a "use client" file, never log it, never expose a public route
--    that returns raw rows.

-- ============================================================
-- SEED ROWS — so the dashboard + bot show something live on minute one.
-- Day 2: delete these and add your own real data for your vertical.
-- ============================================================
insert into records (title, status, amount, category, due_date, notes) values
  ('Acme Sdn Bhd',               'open',    5000, 'lead',    current_date + 6,  'Met at workshop, wants AI audit'),
  ('Invoice #001 - Acme',        'pending', 5000, 'invoice', current_date + 11, 'Sent, awaiting bank transfer'),
  ('Beta Trading',               'won',     3200, 'lead',    null,              'Closed - onboarding next week'),
  ('Reel: 3 ways AI saves time', 'done',       0, 'post',    current_date + 1,  'Posted, 12k views'),
  ('Onboard Beta Trading',       'open',       0, 'task',    current_date + 8,  'Kickoff call + setup'),
  ('Invoice #002 - Lai',         'pending', 2400, 'invoice', current_date - 2,  'Overdue - chase payment'),
  ('Follow up Keith',            'open',       0, 'task',    current_date + 2,  'Send proposal recap'),
  ('Cendana Group',              'open',    4500, 'lead',    current_date + 14, 'Referral - warm');
