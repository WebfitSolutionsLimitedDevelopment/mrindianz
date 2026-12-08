import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { PageHero } from "@/components/site/page-hero";
import { EmptyState } from "@/components/ui/empty-state";
import { ButtonLink } from "@/components/ui/button";
import { ApplyForm } from "@/components/forms/apply-form";
import { InterestForm } from "@/components/forms/interest-form";
import { PendingApproval } from "@/components/ui/badge";
import { getSections, getSettings } from "@/lib/content/repo";
import { getRegistrationState } from "@/lib/registration";
import { FEE_DISCLOSURE, PHOTO_GUIDANCE, STORY_GUIDANCE } from "@/lib/content/defaults";
import { formatNzDateTime } from "@/lib/format";
import { STOCK } from "@/lib/content/stock";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Apply",
  description: "Apply online for Mr. IndiaNZ 2027. Four short steps: your details, your story, photos and consent.",
  alternates: { canonical: "/apply" },
};

export default async function ApplyPage() {
  const [settings, reg, comp] = await Promise.all([getSettings(), getRegistrationState(), getSections("competition")]);
  const { event, registration } = settings;
  const eligibility = comp.eligibility?.content.items ?? [];
  const entryCriteria = comp.eligibility?.content.body;
  const commitments = [
    ["Rehearsals", `Compulsory rehearsal weekend, ${event.rehearsalDisplay}.`],
    ["Event night", `${event.finaleDisplay}, ${event.venueName}.`],
    ["Auditions", "Shortlisted applicants are invited to an audition before finalists are selected."],
  ];

  return (
    <>
      <PageHero image={STOCK.silhouette} eyebrow="Mr. IndiaNZ 2027" title={<>Apply for <em className="text-foil">Mr. IndiaNZ 2027</em>.</>}
        intro={reg.state === "open" ? "Full training provided, equal footing is given. The form has four short steps." : "Applications aren't open yet. Register your interest and we'll let you know as soon as they open."}>
        {reg.state === "open" && registration.datesApproved && (
          <p className="text-sm text-white/85">Applications close {formatNzDateTime(reg.closesAt)} (NZ time).</p>
        )}
        {reg.state === "open" && reg.stagingOverride && (
          <p className="mt-4 max-w-2xl rounded-2xl border border-gold/50 bg-gold/10 p-4 text-sm text-gold-bright" role="note">
            Test environment: registration is open for testing even though eligibility, age policy or legal terms are still pending approval.
          </p>
        )}
      </PageHero>
      <Section tone="cream" className="pt-12 sm:pt-16">
        <div className="mx-auto max-w-4xl">
          {reg.state === "open" ? (
            <>
            <section aria-labelledby="before-h" className="card mb-8 p-6 sm:p-10">
              <h2 id="before-h" className="text-3xl text-espresso">Before you apply</h2>
              {entryCriteria && <p className="mt-5 border-l-2 border-gold pl-4 text-base font-semibold leading-relaxed text-espresso sm:text-lg">{entryCriteria}</p>}
              <div className="mt-6 grid gap-8 md:grid-cols-2">
                <div>
                  <p className="eyebrow">Eligibility</p>
                  <ul className="mt-3 space-y-3">
                    {eligibility.map((i) => <li key={i.title} className="text-[15px] leading-relaxed text-stone"><span className="font-semibold text-espresso">{i.title}.</span> {i.body}</li>)}
                  </ul>
                  {(!registration.eligibilityApproved || !registration.agePolicyApproved) && <div className="mt-4"><PendingApproval dark label="Subject to final confirmation" /></div>}
                </div>
                <div>
                  <p className="eyebrow">Key commitments</p>
                  <ul className="mt-3 space-y-3">
                    {commitments.map(([k, v]) => <li key={k} className="text-[15px] leading-relaxed text-stone"><span className="font-semibold text-espresso">{k}.</span> {v}</li>)}
                  </ul>
                  <p className="mt-5 text-sm font-semibold text-gold">Full training provided, equal footing is given.</p>
                </div>
              </div>
            </section>
            <div className="card p-6 sm:p-12">
            <ApplyForm
              policy={{ minimumAge: registration.minimumAge, referenceDate: registration.ageReferenceDate, approved: registration.agePolicyApproved }}
              feeDisclosure={FEE_DISCLOSURE}
              storyGuidance={STORY_GUIDANCE}
              photoGuidance={PHOTO_GUIDANCE}
              rehearsalDisplay={event.rehearsalDisplay}
              finaleDisplay={event.finaleDisplay}
            />
            </div>
            </>
          ) : reg.state === "closed" ? (
            <EmptyState title="Applications have closed" action={<ButtonLink href="/contestants" variant="secondary">Meet the contestants</ButtonLink>}>
              Thank you for your interest in Mr. IndiaNZ 2027.
            </EmptyState>
          ) : (
            <div className="card mx-auto max-w-2xl p-7 sm:p-10">
              <h2 className="text-3xl text-espresso">Register your interest</h2>
              <p className="mb-8 mt-2 text-stone">Leave your details and we&apos;ll tell you when applications open. Full training provided, equal footing is given.</p>
              <InterestForm />
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
