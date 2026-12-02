import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CalendarDays, MapPin, Sparkles } from "lucide-react";
import { Section } from "@/components/ui/section";
import { PageHero } from "@/components/site/page-hero";
import { InterestForm } from "@/components/forms/interest-form";
import { getSettings } from "@/lib/content/repo";
import { getRegistrationState } from "@/lib/registration";
import { STOCK } from "@/lib/content/stock";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Register your interest",
  description: "Register your interest in Mr. IndiaNZ 2027 and we'll let you know as soon as applications open. Full training provided, equal footing is given.",
  alternates: { canonical: "/register-interest" },
};

export default async function RegisterInterestPage() {
  const [{ event }, reg] = await Promise.all([getSettings(), getRegistrationState()]);
  // One clear path: once applications open, the same buttons lead straight to the application form.
  if (reg.state === "open") redirect("/apply");

  return (
    <>
      <PageHero image={STOCK.silhouette} eyebrow="Mr. IndiaNZ 2027" title={<>Register your <em className="text-foil">interest</em>.</>}
        intro="Applications aren't open yet. Leave your details and we'll let you know as soon as they open." />
      <Section tone="cream" className="pt-12 sm:pt-16">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_1.5fr]">
          <ul className="space-y-4">
            {[
              [CalendarDays, "Date", event.finaleDisplay],
              [MapPin, "Venue", event.venueName],
              [Sparkles, "Training", "Full training provided, equal footing is given. No modelling or pageant experience needed."],
            ].map(([Icon, k, v]) => {
              const I = Icon as typeof Sparkles;
              return (
                <li key={k as string} className="card flex gap-4 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-gold-bright to-gold-deep text-ink"><I aria-hidden className="h-5 w-5" /></span>
                  <div><p className="eyebrow">{k as string}</p><p className="mt-1 text-espresso">{v as string}</p></div>
                </li>
              );
            })}
          </ul>
          <div className="card relative p-7 sm:p-10"><InterestForm /></div>
        </div>
      </Section>
    </>
  );
}
