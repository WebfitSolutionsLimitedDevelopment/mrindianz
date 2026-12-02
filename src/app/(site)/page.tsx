/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Prose, Section, SectionHeading } from "@/components/ui/section";
import { Countdown } from "@/components/site/countdown";
import { FaqList } from "@/components/site/faq-list";
import { ContestantCard } from "@/components/site/contestant-card";
import { JsonLd } from "@/components/site/json-ld";
import { Logo } from "@/components/site/logo";
import { FamilyLogos } from "@/components/site/family-logos";
import { SPONSOR_MESSAGE, SponsorPhoto } from "@/components/site/sponsor-feature";
import { StageBackdrop } from "@/components/site/stage";
import { getFaqs, getSections, getSettings } from "@/lib/content/repo";
import { getPublishedContestants } from "@/lib/contestants/repo";
import { getActiveCampaign } from "@/lib/voting/repo";
import { effectiveVotingState } from "@/lib/voting/state";
import { ctaForState, getRegistrationState } from "@/lib/registration";
import { formatNzDateTime } from "@/lib/format";
import { absoluteUrl } from "@/lib/site";
import { STOCK } from "@/lib/content/stock";

export const revalidate = 60;
export const metadata: Metadata = { alternates: { canonical: "/" } };

function InstagramGlyph({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default async function HomePage() {
  const [settings, sections, faqs, contestants, campaign, reg] = await Promise.all([
    getSettings(), getSections("home"), getFaqs(), getPublishedContestants(), getActiveCampaign(), getRegistrationState(),
  ]);
  const { event, media, contact, registration } = settings;
  const votingState = campaign ? effectiveVotingState(campaign) : "draft";
  const cta = ctaForState(reg);
  const [year] = event.name.match(/\d{4}/) ?? ["2027"];
  const instagram = contact.socials.instagram;
  const intro = sections.about;
  const producer = sections.organiser;
  const [street, ...rest] = event.venueAddress.split(",");

  const eventJsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.name,
    description: event.shortDescription,
    startDate: event.finaleDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: event.venueName, address: { "@type": "PostalAddress", streetAddress: street.trim(), addressLocality: rest[0]?.replace(/\d+/g, "").trim() || "Auckland", addressCountry: "NZ" } },
    organizer: { "@type": "Organization", name: event.organiser, url: "https://rhythmhouse.co.nz/" },
    image: [absoluteUrl("/brand/og-default.jpg")],
    url: absoluteUrl("/"),
  };

  return (
    <>
      <JsonLd data={eventJsonLd} />

      {/* ───────────── HERO: navy, one spotlight, one image. Everything a contestant needs on the first screen. ───────────── */}
      <section aria-labelledby="hero-title" className="on-dark relative isolate overflow-hidden bg-ink text-ivory">
        <div aria-hidden className="absolute inset-0">
          <img src={media.heroImage ?? STOCK.silhouette} alt="" fetchPriority="high" loading="eager"
            className="absolute inset-0 h-full w-full object-cover object-[62%_30%] opacity-45 lg:left-auto lg:w-[60%] lg:opacity-95" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,12,32,.55)_0%,rgba(6,12,32,.75)_45%,#060c20_100%)] lg:bg-[linear-gradient(90deg,#060c20_0%,#060c20_38%,rgba(6,12,32,.55)_62%,rgba(6,12,32,.15)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(55%_45%_at_30%_0%,rgba(212,175,55,.20),transparent_70%)]" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#060c20]" />
        </div>

        <div className="container-x relative flex min-h-[100svh] flex-col justify-center pb-14 pt-28 sm:pt-32 lg:min-h-[86vh]">
          <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
            <h1 id="hero-title">
              <Logo variant="colour" priority className="mx-auto h-auto w-[250px] sm:w-[340px] lg:mx-0 lg:w-[400px]" />
              <span className="mt-3 block font-display text-4xl italic text-gold-bright sm:text-5xl">{year}</span>
            </h1>

            <dl className="mt-8 space-y-1">
              <dt className="eyebrow eyebrow-dark">Save the date</dt>
              <dd className="font-display text-[1.75rem] leading-tight text-white sm:text-4xl">{event.finaleDisplay}</dd>
              <dt className="sr-only">Venue</dt>
              <dd className="text-lg text-white/90 sm:text-xl">{event.venueName}</dd>
            </dl>

            <div className="mt-8 flex flex-col items-center gap-3 lg:items-start">
              <ButtonLink href={cta.href} size="lg" className="w-full max-w-xs sm:w-auto">{cta.label}</ButtonLink>
              <p className="flex max-w-xs items-start gap-2 text-left text-sm font-semibold text-gold sm:max-w-none"><Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0" /> Full training provided, equal footing is given.</p>
              {cta.open && registration.datesApproved && (
                <p className="text-sm text-white/85">Applications close {formatNzDateTime(registration.closesAt)} (NZ time)</p>
              )}
            </div>

            <div className="mt-8 flex flex-col items-center gap-5 sm:flex-row sm:justify-center lg:justify-start">
              <Link href="/competition" className="inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-gold/60 underline-offset-4 hover:text-gold-bright">
                About the competition <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
              {event.countdownEnabled && <Countdown date={event.finaleDate} label={`Mr. IndiaNZ ${year}`} />}
            </div>

            <p className="mt-10 text-xs uppercase tracking-[0.22em] text-white/75">Produced by <span className="text-gold-bright">{event.organiser}</span></p>
          </div>
        </div>
      </section>

      {/* ───────────── SUPPORT STRIP ───────────── */}
      <section aria-labelledby="support-title" className="on-dark relative border-y border-gold/30 bg-onyx">
        <div className="container-x grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <SponsorPhoto />
          <div className="text-center lg:text-left">
            <p className="eyebrow eyebrow-dark">Sponsors</p>
            <h2 id="support-title" className="mt-3 text-3xl text-white sm:text-4xl">Support Mr. IndiaNZ</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/90">{SPONSOR_MESSAGE}</p>
            <p className="mt-3 text-mist">We&apos;re looking for sponsors and community supporters for Mr. IndiaNZ {year}.</p>
          <div className="mt-7 flex w-full flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <ButtonLink href="/contact?subject=Sponsorship%20enquiry" variant="secondary">Sponsorship enquiries</ButtonLink>
            {instagram && (
              <ButtonLink href={instagram} target="_blank" rel="noopener noreferrer" variant="secondary" aria-label="Follow Mr. IndiaNZ on Instagram for event and application updates (opens in a new tab)">
                <InstagramGlyph className="h-4 w-4" /> Follow on Instagram
              </ButtonLink>
            )}
          </div>
          </div>
        </div>
      </section>

      {/* ───────────── PRODUCER CREDIT + LOGOS ───────────── */}
      <Section tone="ivory" labelledBy="producer-title" className="py-14 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <p className="eyebrow">The team behind it</p>
            <h2 id="producer-title" className="mt-3 text-[2rem] leading-tight text-espresso sm:text-[2.6rem]">{producer?.content.title ?? `Produced by ${event.organiser}`}</h2>
            {producer?.content.body && <Prose text={producer.content.body} className="mt-5 text-stone" />}
          </div>
          <FamilyLogos />
        </div>
      </Section>

      {/* ───────────── INTRODUCTION (merged intro, pillars and why enter) ───────────── */}
      <Section tone="cream" id="about" labelledBy="intro-title">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeading align="center" eyebrow={`Mr. IndiaNZ ${year}`} id="intro-title" title={intro?.content.title ?? "Ready to step into the spotlight?"} className="mb-6" />
          {intro?.content.body && <Prose text={intro.content.body} className="mx-auto text-lg text-stone" />}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href={cta.href} size="lg">{cta.label}</ButtonLink>
            <ButtonLink href="/competition" variant="outline" size="lg">About the competition</ButtonLink>
          </div>
          <p className="mt-4 text-sm font-semibold text-gold">Full training provided, equal footing is given.</p>
        </div>
      </Section>

      {/* ───────────── CONTESTANTS (only once announced) ───────────── */}
      {contestants.length > 0 && (
        <Section tone="ivory" labelledBy="contestants-title">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Contestants" id="contestants-title" title="Meet the finalists." className="mb-0" />
            <Link href="/contestants" className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-gold-ink hover:text-espresso">All contestants <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
          </div>
          <div data-reveal-stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {contestants.slice(0, 4).map((c) => <ContestantCard key={c.id} c={c} votingOpen={votingState === "open"} />)}
          </div>
        </Section>
      )}

      {/* ───────────── PEOPLE'S CHOICE (only while voting is open) ───────────── */}
      {votingState === "open" && sections.peoples_choice && (
        <section aria-labelledby="pc-title" className="on-dark relative isolate overflow-hidden bg-ink py-20 text-ivory sm:py-28">
          <StageBackdrop image={STOCK.haze} />
          <div className="container-x relative grid items-center gap-10 lg:grid-cols-2">
            <SectionHeading dark eyebrow="People's Choice Award" id="pc-title" title={<>Your vote. <em className="text-foil">Their moment.</em></>} className="mb-0" />
            <div>
              <Prose text={sections.peoples_choice.content.body} className="text-mist" />
              <div className="mt-8"><ButtonLink href="/peoples-choice">Vote &amp; Support</ButtonLink></div>
            </div>
          </div>
        </section>
      )}

      {/* ───────────── FAQ ───────────── */}
      <Section tone="ivory" labelledBy="faq-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading eyebrow="FAQ" id="faq-title" title="Questions, answered." />
            <ButtonLink href="/faq" variant="outline">All FAQs</ButtonLink>
          </div>
          <FaqList faqs={faqs.slice(0, 5)} />
        </div>
      </Section>

      {/* ───────────── FINAL CTA ───────────── */}
      <section aria-labelledby="cta-title" className="on-dark relative isolate overflow-hidden bg-ink py-24 text-center text-ivory sm:py-32">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_60%_at_50%_0%,rgba(212,175,55,.18),transparent_70%)]" />
        <div className="container-x relative">
          <p className="eyebrow eyebrow-dark">{event.finaleDisplay} · {event.venueName}</p>
          <h2 id="cta-title" className="mx-auto mt-6 max-w-3xl text-[2.6rem] leading-[1.05] text-white sm:text-6xl">Ready to step into the <em className="text-foil">spotlight</em>?</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/85">No modelling or pageant experience is needed.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href={cta.href} size="lg">{cta.label}</ButtonLink>
            <ButtonLink href="/faq" variant="secondary" size="lg">Read the FAQ</ButtonLink>
          </div>
          <p className="mt-4 text-sm font-semibold text-gold">Full training provided, equal footing is given.</p>
        </div>
      </section>

      {/* ───────────── PRESENTED-BY LINE (organiser wording, 2 Dec 2026) ───────────── */}
      <section aria-label="Event presenters" className="on-dark border-t border-gold/25 bg-onyx">
        <p className="container-x py-8 text-center font-display text-lg italic leading-relaxed text-white/90 sm:text-xl">
          This event is proudly brought to you by <span className="not-italic text-gold-bright">Rhythm House Events and Films</span> in association with <span className="not-italic text-gold-bright">Tashi Events</span>.
        </p>
      </section>
    </>
  );
}
