import { describe, expect, it } from "vitest";
import { DEFAULT_SETTINGS, FAQ_DEFAULTS, FEE_DISCLOSURE, PAGES, SECTION_DEFAULTS } from "@/lib/content/defaults";
import { CONTESTANT_TERMS } from "@/lib/content/legal";
import { EMAIL_TEMPLATE_DEFAULTS } from "@/lib/email/templates";
import { interestSchema } from "@/lib/validation/interest";
import { ENQUIRY_TYPES } from "@/lib/validation/contact";

// Organiser brief, 2 Dec 2026: confirmed finale date and venue, no "inaugural" wording,
// and no participation fee amount in public recruitment copy or FAQs.
const publicCopy = JSON.stringify({ DEFAULT_SETTINGS, FAQ_DEFAULTS, PAGES, SECTION_DEFAULTS, CONTESTANT_TERMS });

describe("organiser brief: event details and wording", () => {
  it("uses the confirmed Grand Finale date and venue", () => {
    expect(DEFAULT_SETTINGS.event.finaleDate).toBe("2027-04-24");
    expect(DEFAULT_SETTINGS.event.finaleDisplay).toBe("Saturday 24 April 2027");
    expect(DEFAULT_SETTINGS.event.venueName).toBe("Auckland Town Hall");
    expect(DEFAULT_SETTINGS.milestones.at(-1)?.date).toBe("2027-04-24");
  });

  it("keeps the rehearsal dates unchanged", () => {
    expect(DEFAULT_SETTINGS.event.rehearsalStart).toBe("2027-03-20");
    expect(DEFAULT_SETTINGS.event.rehearsalEnd).toBe("2027-03-21");
  });

  it("has no references to the old date or venue", () => {
    expect(publicCopy).not.toMatch(/3 April|2027-04-03|The Cloud|Queens Wharf/);
  });

  it("drops 'inaugural' / 'first-ever' style wording", () => {
    // Section keys are internal identifiers; only visible titles and text matter here.
    const visible = JSON.stringify({ DEFAULT_SETTINGS, FAQ_DEFAULTS, FEE_DISCLOSURE, PAGES, CONTESTANT_TERMS, sections: SECTION_DEFAULTS.map((x) => x.content) });
    expect(visible).not.toMatch(/inaugural|first-ever|first ever|world-first/i);
  });

  it("has no 'Grand Finale' wording anywhere in public copy or emails (Hemant, 2 Dec 2026)", () => {
    const visible = JSON.stringify({ DEFAULT_SETTINGS, FAQ_DEFAULTS, PAGES, CONTESTANT_TERMS, EMAIL_TEMPLATE_DEFAULTS, sections: SECTION_DEFAULTS.map((x) => x.content) });
    expect(visible).not.toMatch(/grand finale/i);
  });

  it("keeps costs off public pages; the $300 fee line appears on the application form only (8 Dec brief)", () => {
    expect(publicCopy).not.toMatch(/\$\s?3[05]0|NZD 3[05]0|participation costs|apply free/i);
    const received = EMAIL_TEMPLATE_DEFAULTS.find((t) => t.key === "application_received");
    expect(received?.body).not.toMatch(/\$|\bfee\b|\bcosts?\b/i);
    expect(FEE_DISCLOSURE).toBe("A $300 entry fee applies only to contestants who are selected to participate.");
    expect(SECTION_DEFAULTS.find((s) => s.key === "fee")).toBeUndefined();
    expect(FAQ_DEFAULTS.some((f) => /cost|fee/i.test(f.question + f.answer))).toBe(false);
  });

  it("shows the organiser's entry criteria before the form", () => {
    const el = SECTION_DEFAULTS.find((s) => s.page === "competition" && s.key === "eligibility");
    expect(el?.content.body).toBe("Mr. IndiaNZ is open to males of Indian origin who live in New Zealand and are over 20 years of age. Applicants must be New Zealand permanent residents, New Zealand citizens, or have been born in New Zealand.");
  });

  it("applies Dharmesh's 4 Dec changes", () => {
    expect(FAQ_DEFAULTS.map((f) => f.question)).not.toContain("Does it cost anything to apply?");
    expect(FAQ_DEFAULTS.map((f) => f.question)).not.toContain("What are the competition rounds?");
    expect(JSON.stringify(SECTION_DEFAULTS)).not.toMatch(/No modelling or pageant experience is needed/);
    expect(DEFAULT_SETTINGS.event.venueAddress).not.toMatch(/Queen Street/);
  });

  it("uses the organiser's homepage and producer copy", () => {
    const about = SECTION_DEFAULTS.find((s) => s.page === "home" && s.key === "about");
    expect(about?.content.title).toBe("Ready to step into the spotlight?");
    const producer = SECTION_DEFAULTS.find((s) => s.page === "home" && s.key === "organiser");
    expect(producer?.content.title).toBe("Produced by Rhythm House Events & Films");
    expect(producer?.content.body).toMatch(/since 2002/);
  });
});

describe("register-interest form", () => {
  const base = { name: "Arjun Patel", email: "ARJUN@example.com", region: "Auckland", consent: "yes", website: "", startedAt: "1700000000000" };

  it("accepts a minimal valid submission and normalises email and phone", () => {
    const r = interestSchema.safeParse({ ...base, phone: "021 123 4567" });
    expect(r.success).toBe(true);
    if (r.success) {
      expect(r.data.email).toBe("arjun@example.com");
      expect(r.data.phone).toBe("+64211234567");
    }
  });

  it("treats mobile as optional", () => {
    const r = interestSchema.safeParse(base);
    expect(r.success && r.data.phone).toBe(undefined);
  });

  it("requires consent and a known region", () => {
    expect(interestSchema.safeParse({ ...base, consent: undefined }).success).toBe(false);
    expect(interestSchema.safeParse({ ...base, region: "Atlantis" }).success).toBe(false);
  });

  it("rejects an invalid mobile number", () => {
    expect(interestSchema.safeParse({ ...base, phone: "abc" }).success).toBe(false);
  });

  it("files submissions under an enquiry type the admin can filter", () => {
    expect(ENQUIRY_TYPES).toContain("Register interest");
  });
});
