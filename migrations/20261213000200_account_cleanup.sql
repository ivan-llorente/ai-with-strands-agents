alter table public.learning_state
  add constraint learning_state_owner_fk foreign key (owner_id)
  references auth."user"(id) on delete cascade;
