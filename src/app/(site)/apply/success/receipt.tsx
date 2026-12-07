"use client";
import { useMemo, useSyncExternalStore } from "react";

interface Receipt { reference: string; email: string; emailStatus: string }

const KEY = "minz-apply-receipt";
const subscribe = () => () => {};

export function ApplicationReceipt({ reference }: { reference: string }) {
  const raw = useSyncExternalStore(subscribe, () => {
    try { return sessionStorage.getItem(KEY); } catch { return null; }
  }, () => null);
  const receipt = useMemo<Receipt | null>(() => {
    try {
      const r = JSON.parse(raw ?? "null") as Receipt | null;
      return r && r.reference === reference ? r : null;
    } catch { return null; }
  }, [raw, reference]);

  const sent = receipt?.emailStatus === "sent" || receipt?.emailStatus === "already_sent";
  return (
    <div className="space-y-4 text-lg leading-relaxed text-espresso/90">
      <p>
        Thank you so much for your application for Mr. IndiaNZ. Our team will be in touch within one working day. If you haven&apos;t heard from us by then, please feel free to call us on{" "}
        <a className="whitespace-nowrap text-gold-ink underline" href="tel:+64212727454">0212 727 454</a>.
      </p>
      {sent && receipt ? (
        <p>A confirmation email has been sent to <strong className="break-all text-espresso">{receipt.email}</strong>. Please check your inbox and spam folder.</p>
      ) : (
        <p className="text-stone">Please keep your application reference below. We were not able to confirm that an acknowledgement email was sent.</p>
      )}
    </div>
  );
}
