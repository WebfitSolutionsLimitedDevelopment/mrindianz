-- ═══════════════════════════════════════════════════════════════════════════
-- Mr. IndiaNZ — OPEN applications on the live site (requested 7 Dec 2026)
-- Run AFTER 07. Touches ONLY the mrindianz schema. Safe to run more than once.
-- This records that Rhythm House has approved the eligibility, privacy statement
-- and contestant terms as currently published, and opens applications from now.
-- To close again, run 08b-close-applications.sql.
-- ═══════════════════════════════════════════════════════════════════════════
begin;

update mrindianz.site_settings
  set published = published
        || jsonb_build_object('eligibilityApproved', true, 'agePolicyApproved', true, 'minimumAge', 20,
                              'opensAt', to_char(now() at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS"Z"')),
      draft = null, published_at = now(), updated_at = now()
  where key = 'registration';

update mrindianz.site_settings
  set published = jsonb_set(published, '{approved}',
        coalesce(published->'approved', '{}'::jsonb) || '{"privacy": true, "contestantTerms": true}'::jsonb),
      draft = null, published_at = now(), updated_at = now()
  where key = 'legal';

commit;

-- Check: every value should be true (age 20), opens_at in the past, closes_at 2027-01-31
select 'eligibility approved' as item, published->>'eligibilityApproved' as value from mrindianz.site_settings where key = 'registration'
union all select 'age policy', (published->>'minimumAge') || ' / ' || (published->>'agePolicyApproved') from mrindianz.site_settings where key = 'registration'
union all select 'opens at', published->>'opensAt' from mrindianz.site_settings where key = 'registration'
union all select 'closes at', published->>'closesAt' from mrindianz.site_settings where key = 'registration'
union all select 'privacy approved', published#>>'{approved,privacy}' from mrindianz.site_settings where key = 'legal'
union all select 'contestant terms approved', published#>>'{approved,contestantTerms}' from mrindianz.site_settings where key = 'legal';
