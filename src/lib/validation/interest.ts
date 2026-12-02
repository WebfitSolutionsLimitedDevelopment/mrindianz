import { z } from "zod";
import { CANONICAL_REGIONS } from "@/lib/content/defaults";
import { emailSchema, normaliseNzPhone, trimmed } from "./common";

/** Short "register your interest" form shown while applications are closed. */
export const interestSchema = z.object({
  name: trimmed(2, 100, "Name"),
  email: emailSchema,
  phone: z
    .string()
    .trim()
    .max(30)
    .optional()
    .transform((v, ctx) => {
      if (!v) return undefined;
      const n = normaliseNzPhone(v);
      if (!n) {
        ctx.addIssue({ code: "custom", message: "Enter a valid mobile number, or leave this blank" });
        return z.NEVER;
      }
      return n;
    }),
  region: z.enum(CANONICAL_REGIONS, { error: "Choose your region" }),
  consent: z.literal("yes", { error: "Please agree to be contacted about applications" }),
  // Spam protection: honeypot must stay empty; form must not be submitted implausibly fast.
  website: z.string().max(0, { error: "Spam detected" }).optional().default(""),
  startedAt: z.coerce.number().int().positive(),
});
export type InterestInput = z.infer<typeof interestSchema>;
