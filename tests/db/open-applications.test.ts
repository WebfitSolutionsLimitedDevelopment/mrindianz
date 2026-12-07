import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { createTestDb } from "./harness";
import { registrationState } from "@/lib/registration-state";
import { DEFAULT_SETTINGS, type SiteSettings } from "@/lib/content/defaults";

describe("08 open / 08b close applications", () => {
  it("opens registration in production mode and closes it again", async () => {
    const db = await createTestDb();
    await db.exec(`truncate mrindianz.content_sections, mrindianz.faqs, mrindianz.email_templates, mrindianz.site_settings cascade;
                   delete from mrindianz.content_pages;`);
    await db.exec(readFileSync("tests/db/fixtures/content-2026-11-18.sql", "utf8"));
    for (const f of ["04-organiser-update-2026-12", "05-organiser-update-2026-12b", "06-organiser-update-2026-12c", "07-application-form-2026-12d"]) {
      await db.exec(readFileSync(`supabase/setup/${f}.sql`, "utf8"));
    }
    const settings = async (): Promise<SiteSettings> => {
      const rows = (await db.query<{ key: string; published: unknown }>(`select key, published from mrindianz.site_settings`)).rows;
      const s = structuredClone(DEFAULT_SETTINGS) as unknown as Record<string, unknown>;
      for (const r of rows) s[r.key] = r.published;
      return s as unknown as SiteSettings;
    };
    const prod = { enabledFlag: true, allowUnapproved: false };
    expect(registrationState(await settings(), prod).state).toBe("pending_approval");
    const open = readFileSync("supabase/setup/08-open-applications.sql", "utf8");
    await db.exec(open); await db.exec(open);
    expect(registrationState(await settings(), prod).state).toBe("open");
    await db.exec(readFileSync("supabase/setup/08b-close-applications.sql", "utf8"));
    expect(registrationState(await settings(), prod).state).toBe("pending_approval");
  }, 60_000);
});
