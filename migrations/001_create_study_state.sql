create table if not exists user_study_state (
  user_sub text primary key,
  state_json jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
