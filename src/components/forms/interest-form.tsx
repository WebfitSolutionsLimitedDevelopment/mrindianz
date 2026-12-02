"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitInterest, type InterestState } from "@/app/(site)/register-interest/actions";
import { Button, ButtonLink } from "@/components/ui/button";
import { Field, describedBy, inputClasses } from "./field";
import { CANONICAL_REGIONS } from "@/lib/content/defaults";

export function InterestForm() {
  const [state, action, pending] = useActionState<InterestState, FormData>(submitInterest, { status: "idle" });
  const [startedAt] = useState(() => Date.now());
  const fe = state.status === "error" ? state.fieldErrors ?? {} : {};

  if (state.status === "success") {
    return (
      <div role="status" className="text-center">
        <CheckCircle2 aria-hidden className="mx-auto h-12 w-12 text-gold" strokeWidth={1.4} />
        <h2 className="mt-5 text-3xl text-espresso sm:text-4xl">You&apos;re on the list.</h2>
        <p className="mx-auto mt-4 max-w-md text-stone">
          {state.emailed ? "We've sent a confirmation to your email address. " : ""}
          We&apos;ll let you know as soon as applications open for Mr. IndiaNZ 2027.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/competition" variant="outline">About the competition</ButtonLink>
          <ButtonLink href="/faq" variant="outline">Read the FAQ</ButtonLink>
        </div>
      </div>
    );
  }

  const check = "mt-1 h-5 w-5 shrink-0 accent-[var(--color-gold)]";
  return (
    <form action={action} noValidate className="space-y-6">
      {state.status === "error" && <p role="alert" className="rounded-xl border border-danger-ink/60 p-4 text-danger-ink">{state.message}</p>}
      <input type="hidden" name="startedAt" value={startedAt} />
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <Field id="i-name" label="Full name" required error={fe.name}>
        <input id="i-name" name="name" required maxLength={100} autoComplete="name" className={inputClasses} aria-invalid={!!fe.name} aria-describedby={describedBy("i-name", null, fe.name)} />
      </Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="i-email" label="Email" required error={fe.email}>
          <input id="i-email" name="email" type="email" required maxLength={254} autoComplete="email" inputMode="email" className={inputClasses} aria-invalid={!!fe.email} aria-describedby={describedBy("i-email", null, fe.email)} />
        </Field>
        <Field id="i-phone" label="Mobile" error={fe.phone}>
          <input id="i-phone" name="phone" type="tel" maxLength={30} autoComplete="tel" inputMode="tel" className={inputClasses} aria-invalid={!!fe.phone} aria-describedby={describedBy("i-phone", null, fe.phone)} />
        </Field>
      </div>
      <Field id="i-region" label="Where do you live?" required error={fe.region}>
        <select id="i-region" name="region" required defaultValue="" className={inputClasses} aria-invalid={!!fe.region} aria-describedby={describedBy("i-region", null, fe.region)}>
          <option value="" disabled>Choose your region</option>
          {CANONICAL_REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
      </Field>
      <fieldset className="space-y-4">
        <legend className="sr-only">Confirmations</legend>
        <label className="flex gap-3 text-[15px] leading-relaxed text-espresso">
          <input type="checkbox" name="consent" value="yes" required className={check} aria-invalid={!!fe.consent} aria-describedby={fe.consent ? "i-consent-error" : undefined} />
          <span>Contact me about Mr. IndiaNZ 2027 applications. I&apos;ve read the <Link href="/privacy" target="_blank" className="text-gold-ink underline">privacy statement</Link>.</span>
        </label>
        {fe.consent && <p id="i-consent-error" role="alert" className="-mt-2 text-sm font-medium text-danger-ink">{fe.consent}</p>}
      </fieldset>
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">{pending ? "Sending…" : "Register your interest"}</Button>
        <p className="text-sm font-semibold text-gold">Full training provided, equal footing is given.</p>
      </div>
    </form>
  );
}
