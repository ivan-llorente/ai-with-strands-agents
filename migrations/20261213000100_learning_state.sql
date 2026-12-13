-- One independently editable field per row. An empty value is a cleared field.
create table public.learning_state (
  owner_id text not null default auth.uid(),
  project text not null check (project ~ '^[a-z0-9-]{1,60}$'),
  item text not null check (item ~ '^(track|last|(done|bookmark|note)/[0-9]{2})$'),
  value text not null check (char_length(value) <= 4000),
  revision integer not null default 1 check (revision > 0),
  primary key (owner_id, project, item),
  check (case
    when item = 'track' then value in ('Python', 'TypeScript', '')
    when item = 'last' then value ~ '^[0-9]{2}$'
    when item like 'note/%' then true
    else value in ('1', '')
  end)
);
alter table public.learning_state enable row level security;
grant select, insert on public.learning_state to authenticated;
grant update (value, revision) on public.learning_state to authenticated;
create policy personal_state on public.learning_state for all to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));
