-- Mr. IndiaNZ: create (or reset) the Rhythm House admin login and give it organiser access — one script.
-- BEFORE RUNNING: replace PUT-PASSWORD-HERE (line below) with your own password, 12+ characters.
-- Do not save this query in Supabase with the real password in it, and never commit it.
-- Touches auth.users / auth.identities (the login) and the mrindianz schema (the role). Safe to run again:
-- a second run just sets the password to the one you typed and keeps the role.
do $$
declare
  v_email    text := 'rhythmhouse.nz@gmail.com';
  v_password text := 'PUT-PASSWORD-HERE';
  v_id       uuid;
begin
  if v_password = 'PUT-PASSWORD-HERE' or length(v_password) < 12 then
    raise exception 'Replace PUT-PASSWORD-HERE with a password of at least 12 characters, then run again.';
  end if;

  select id into v_id from auth.users where lower(email) = lower(v_email);

  if v_id is null then
    v_id := gen_random_uuid();
    insert into auth.users (
      instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
      raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
      confirmation_token, recovery_token, email_change_token_new, email_change
    ) values (
      '00000000-0000-0000-0000-000000000000', v_id, 'authenticated', 'authenticated', v_email,
      extensions.crypt(v_password, extensions.gen_salt('bf')), now(),
      '{"provider":"email","providers":["email"]}'::jsonb, '{}'::jsonb, now(), now(),
      '', '', '', ''
    );
    insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
    values (gen_random_uuid(), v_id, v_id::text,
            jsonb_build_object('sub', v_id::text, 'email', v_email, 'email_verified', true),
            'email', now(), now(), now());
  else
    update auth.users
      set encrypted_password = extensions.crypt(v_password, extensions.gen_salt('bf')),
          email_confirmed_at = coalesce(email_confirmed_at, now()),
          updated_at = now()
      where id = v_id;
  end if;

  insert into mrindianz.profiles (id, email, full_name)
    values (v_id, v_email, 'Rhythm House Events & Films')
    on conflict (id) do nothing;

  insert into mrindianz.admin_roles (user_id, role)
    values (v_id, 'organiser_admin')
    on conflict do nothing;
end $$;

-- Check: one row → rhythmhouse.nz@gmail.com | organiser_admin | true | true
select u.email, r.role,
       u.email_confirmed_at is not null as confirmed,
       exists (select 1 from auth.identities i where i.user_id = u.id and i.provider = 'email') as has_identity
from auth.users u join mrindianz.admin_roles r on r.user_id = u.id
where lower(u.email) = 'rhythmhouse.nz@gmail.com';
