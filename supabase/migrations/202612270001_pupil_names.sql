begin;

-- The existing trigger handles inserts as well as legacy email confirmations.
-- A new anonymous session gets a new pupil ID, never an existing pupil's role.
create or replace function school_private.on_confirmed() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.email_confirmed_at is not null or new.is_anonymous is true then
    insert into school_private.pupils(id, name)
      values (new.id, left(coalesce(nullif(trim(new.raw_user_meta_data->>'name'), ''), 'Ученик'), 80))
      on conflict (id) do nothing;
  end if;
  return new;
end $$;

commit;
