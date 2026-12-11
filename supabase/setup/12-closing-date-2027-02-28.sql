-- Mr. IndiaNZ: applications close automatically at 11:59:59 pm on Sunday 28 February 2027, NZ time
-- (NZDT, UTC+13). Requested by Dharmesh, 11 Dec 2026. The closing date stays hidden on the public site.
-- Touches ONLY the mrindianz schema. Safe to run more than once.
begin;

update mrindianz.site_settings
  set published = published || '{"closesAt": "2027-02-28T23:59:59+13:00", "datesApproved": false}'::jsonb,
      draft = case when draft is null then null else draft || '{"closesAt": "2027-02-28T23:59:59+13:00", "datesApproved": false}'::jsonb end,
      published_at = now(), updated_at = now()
  where key = 'registration';

commit;

-- Check: closes at 2027-02-28T23:59:59+13:00, shown publicly = false, open now = true
select published->>'closesAt' as closes_at,
       published->>'datesApproved' as shown_publicly,
       (now() < (published->>'closesAt')::timestamptz) as open_now
from mrindianz.site_settings where key = 'registration';
