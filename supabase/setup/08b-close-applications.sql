-- Mr. IndiaNZ — CLOSE applications again (live site goes back to "Register your interest").
begin;
update mrindianz.site_settings
  set published = published || '{"eligibilityApproved": false}'::jsonb, draft = null, published_at = now(), updated_at = now()
  where key = 'registration';
commit;
select 'eligibility approved (should be false)' as item, published->>'eligibilityApproved' as value from mrindianz.site_settings where key = 'registration';
