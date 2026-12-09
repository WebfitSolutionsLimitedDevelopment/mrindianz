import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createTestDb } from "./harness";

// Proves supabase/setup/04-organiser-update-2026-12.sql moves the LIVE database (seeded with the
// November content) to the organiser's December brief, and that running it twice is harmless.
describe("04–07 organiser update scripts", () => {
  it("updates date, venue, wording and fee copy in the CMS, idempotently", async () => {
    const db = await createTestDb();
    await db.exec(`truncate mrindianz.content_sections, mrindianz.faqs, mrindianz.email_templates, mrindianz.site_settings cascade;
                   delete from mrindianz.content_pages;`);
    await db.exec(readFileSync("tests/db/fixtures/content-2026-11-18.sql", "utf8"));
    const update = readFileSync("supabase/setup/04-organiser-update-2026-12.sql", "utf8");
    const update2 = readFileSync("supabase/setup/05-organiser-update-2026-12b.sql", "utf8");
    const update3 = readFileSync("supabase/setup/06-organiser-update-2026-12c.sql", "utf8");
    const update4 = readFileSync("supabase/setup/07-application-form-2026-12d.sql", "utf8");
    const update5 = readFileSync("supabase/setup/09-organiser-update-2026-12e.sql", "utf8");
    const update6 = readFileSync("supabase/setup/10-organiser-update-2026-12f.sql", "utf8");
    for (let i = 0; i < 2; i++) { await db.exec(update); await db.exec(update2); await db.exec(update3); await db.exec(update4); await db.exec(update5); await db.exec(update6); }

    const one = async (sql: string) => ((await db.query<{ v: string }>(sql)).rows[0]?.v);
    expect(await one(`select published->>'finaleDisplay' as v from mrindianz.site_settings where key = 'event'`)).toBe("Saturday 24 April 2027");
    expect(await one(`select published->>'venueName' as v from mrindianz.site_settings where key = 'event'`)).toBe("Auckland Town Hall");
    expect(await one(`select published->>'rehearsalDisplay' as v from mrindianz.site_settings where key = 'event'`)).toBe("dates to be confirmed");
    expect(await one(`select published->>'ageReferenceDate' as v from mrindianz.site_settings where key = 'registration'`)).toBe("2027-04-24");
    expect(await one(`select count(*)::text as v from mrindianz.site_settings, jsonb_array_elements(published) m where key = 'milestones'`)).toBe("6");
    expect(await one(`select m->>'date' as v from mrindianz.site_settings, jsonb_array_elements(published) m where key = 'milestones' and m->>'label' = 'Mr. IndiaNZ 2027 — Auckland Town Hall'`)).toBe("2027-04-24");
    expect(await one(`select published->>'title' as v from mrindianz.content_sections where page_slug = 'home' and key = 'about'`)).toBe("Ready to step into the spotlight?");

    const leftovers = await one(`select count(*)::text as v from (
        select published::text t from mrindianz.content_sections
        union all select published::text from mrindianz.site_settings
        union all select question || answer from mrindianz.faqs
        union all select coalesce(meta_description, '') from mrindianz.content_pages) x
      where t ~* '3 April|The Cloud|Queens Wharf|inaugural|\\$350|grand finale'
        or t ~ 'Grand Finale'`);
    expect(leftovers).toBe("0");
    expect(await one(`select body as v from mrindianz.email_templates where key = 'application_received'`)).not.toMatch(/350/);
    expect(await one(`select body as v from mrindianz.email_templates where key = 'contestant_confirmation'`)).toMatch(/Event: Saturday 24 April 2027, Auckland Town Hall/);
    expect(await one(`select count(*)::text as v from mrindianz.email_templates where body ~* 'grand finale'`)).toBe("0");
    expect(await one(`select count(*)::text as v from mrindianz.faqs`)).toBe("13");
    expect(await one(`select count(*)::text as v from mrindianz.faqs where is_published`)).toBe("9");
    expect(await one(`select published->>'venueAddress' as v from mrindianz.site_settings where key = 'event'`)).toBe("Auckland, New Zealand");
    expect(await one(`select count(*)::text as v from mrindianz.content_sections where published::text ilike '%no modelling or pageant experience is needed%'`)).toBe("0");
    // 07 — application form brief
    expect(await one(`select (published->>'minimumAge') || '/' || (published->>'agePolicyApproved') as v from mrindianz.site_settings where key = 'registration'`)).toBe("20/true");
    expect(await one(`select published->>'enabled' as v from mrindianz.site_settings where key = 'registration'`)).not.toBe("true");
    expect(await one(`select published->>'title' as v from mrindianz.content_sections where page_slug = 'competition' and key = 'eligibility'`)).toBe("Eligibility");
    expect(await one(`select answer as v from mrindianz.faqs where question = 'Who is eligible?'`)).toMatch(/men of Indian origin who are over 20.*permanent residents/);
    // 09 — no participation costs in public content
    expect(await one(`select count(*)::text as v from mrindianz.faqs where is_published and (question || answer) ~* '(cost|fee)'`)).toBe("0");
    expect(await one(`select count(*)::text as v from mrindianz.content_sections where key in ('journey', 'process') and published::text ~* '(cost|free online)'`)).toBe("0");
    expect(await one(`select published->>'body' as v from mrindianz.content_sections where page_slug = 'competition' and key = 'eligibility'`)).toMatch(/^Mr\. IndiaNZ is open to men of Indian origin/);
    // 10 — catch-up: one wording, no unconfirmed dates, no drafts or costs in FAQs
    expect(await one(`select count(*)::text as v from mrindianz.faqs where question = 'Who is eligible?' and answer <> (select published->>'body' from mrindianz.content_sections where page_slug = 'competition' and key = 'eligibility')`)).toBe("0");
    expect(await one(`select count(*)::text as v from mrindianz.content_sections where published::text ~ '(20–21 March|20 and Sunday 21|6–7 February|12 February)'`)).toBe("0");
    expect(await one(`select count(*)::text as v from mrindianz.faqs where is_published and question in ('What are the competition rounds?', 'How are contestants selected?')`)).toBe("0");
    expect(await one(`select count(*)::text as v from jsonb_array_elements((select published from mrindianz.site_settings where key = 'milestones')) m where (m->>'confirmed')::boolean`)).toBe("1");
    expect(await one(`select body as v from mrindianz.email_templates where key = 'application_received'`)).toMatch(/within one working day[\s\S]*0212 727 454/);
    expect(await one(`select subject as v from mrindianz.email_templates where key = 'admin_new_application'`)).toMatch(/\{\{name\}\}/);
    expect(await one(`select count(*)::text as v from mrindianz.content_sections where published::text ~* 'minimum age: 18|aged 18'`)).toBe("0");
  }, 60_000);
});
