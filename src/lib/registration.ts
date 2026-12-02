import "server-only";
import { appEnv, serverEnv } from "@/lib/env";
import { getSettings } from "@/lib/content/repo";
import { registrationState } from "@/lib/registration-state";

export async function getRegistrationState() {
  const settings = await getSettings();
  const env = serverEnv();
  return registrationState(settings, {
    enabledFlag: env.REGISTRATION_ENABLED,
    allowUnapproved: env.ALLOW_UNAPPROVED_POLICIES && appEnv() !== "production",
  });
}

/** One clear path for applicants: "Register your interest" until applications open, then "Apply now". */
export function ctaForState(s: Awaited<ReturnType<typeof getRegistrationState>>) {
  return s.state === "open"
    ? { open: true, label: "Apply now", href: "/apply" }
    : { open: false, label: "Register your interest", href: "/register-interest" };
}
