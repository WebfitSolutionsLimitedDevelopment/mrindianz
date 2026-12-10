-- Mr. IndiaNZ: give the Rhythm House inbox access to the admin area (applications, photos, content).
-- Run AFTER creating the login in Supabase: Authentication → Users → Add user → Create new user,
-- email rhythmhouse.nz@gmail.com, your own strong password, "Auto Confirm User" ticked.
-- Touches ONLY the mrindianz schema. Safe to run more than once.
begin;

insert into mrindianz.profiles (id, email, full_name)
  select id, email, 'Rhythm House Events & Films' from auth.users where lower(email) = 'rhythmhouse.nz@gmail.com'
  on conflict (id) do nothing;

insert into mrindianz.admin_roles (user_id, role)
  select id, 'organiser_admin' from auth.users where lower(email) = 'rhythmhouse.nz@gmail.com'
  on conflict do nothing;

commit;

-- Check: one row, role organiser_admin. No rows = the login in step 1 hasn't been created yet.
select u.email, r.role, u.email_confirmed_at is not null as confirmed
from auth.users u join mrindianz.admin_roles r on r.user_id = u.id
where lower(u.email) = 'rhythmhouse.nz@gmail.com';
