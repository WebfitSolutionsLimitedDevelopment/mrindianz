"use server";

import { interestSchema } from "@/lib/validation/interest";
import { MIN_FORM_FILL_MS } from "@/lib/validation/contact";
import { createServiceClient } from "@/lib/supabase/server";
import { rateLimit } from "@/lib/security";
import { notifyAdmins, sendTemplatedEmail } from "@/lib/email/send";

export type InterestState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors?: Record<string, string> }
  | { status: "success"; emailed: boolean };

/**
 * Stores an expression of interest as an enquiry of type "Register interest" so the team
 * sees it in Admin → Enquiries, emails the person an acknowledgement and alerts the organiser.
 */
export async function submitInterest(_prev: InterestState, formData: FormData): Promise<InterestState> {
  const parsed = interestSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) fieldErrors[String(i.path[0])] ??= i.message;
    if (fieldErrors.website) return { status: "success", emailed: false }; // silently drop bots
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors };
  }
  const input = parsed.data;
  if (Date.now() - input.startedAt < MIN_FORM_FILL_MS) return { status: "success", emailed: false };

  if (!(await rateLimit("interest", 5, 3600))) {
    return { status: "error", message: "Too many submissions from this connection. Please try again later." };
  }

  const db = createServiceClient();
  if (!db) return { status: "error", message: "This form is not available yet. Please try again later." };

  const subject = `[Register interest] ${input.region}`;
  const message = [
    "Registered interest in applying for Mr. IndiaNZ 2027.",
    `Region: ${input.region}`,
    `Mobile: ${input.phone ?? "not provided"}`,
    "Agreed to be contacted about applications: yes",
  ].join("\n");

  const { data, error } = await db
    .from("contact_submissions")
    .insert({ name: input.name, email: input.email, subject, message })
    .select("id")
    .single();
  if (error || !data) {
    console.warn(`[interest] insert failed: ${error?.code ?? "unknown"}`);
    return { status: "error", message: "We couldn't save your details. Please try again." };
  }

  const ack = await sendTemplatedEmail({
    templateKey: "contact_acknowledgement", to: input.email, dedupeKey: `interest_ack:${data.id}`,
    vars: { name: input.name.split(" ")[0], subject: "Mr. IndiaNZ 2027 — registering your interest" },
  });
  await notifyAdmins({
    templateKey: "admin_contact_enquiry",
    dedupeKey: `interest_admin:${data.id}`,
    replyTo: input.email,
    vars: { enquiry_type: "Register interest", name: input.name, email: input.email, subject, message },
  });
  return { status: "success", emailed: ack.status === "sent" };
}
