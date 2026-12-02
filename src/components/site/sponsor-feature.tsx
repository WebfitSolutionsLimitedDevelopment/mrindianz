/* eslint-disable @next/next/no-img-element */

/** Organiser-supplied sponsor photo (Miss India South Pacific 2026, same production team). */
export const SPONSOR_MESSAGE =
  "Our sponsors play a key part in helping us keep the spotlight on the contestants' journey as they step up to the challenge.";

export function SponsorPhoto({ className = "" }: { className?: string }) {
  return (
    <figure className={`overflow-hidden rounded-[1.5rem] border border-gold/30 bg-ink shadow-[0_30px_70px_-35px_rgba(0,0,0,.9)] ${className}`}>
      <img
        src="/media/sponsors-misp-2026-1600.webp"
        srcSet="/media/sponsors-misp-2026-900.webp 900w, /media/sponsors-misp-2026-1600.webp 1600w"
        sizes="(min-width: 1024px) 560px, 100vw"
        width={1600}
        height={1054}
        loading="lazy"
        alt="Miss India South Pacific 2026 contestants and team in front of the sponsor wall, including Spectrum Legal"
        className="h-auto w-full"
      />
      <figcaption className="px-5 py-3 text-xs text-mist">
        Miss India South Pacific 2026, from the same production team, with sponsor Spectrum Legal. Photo: JS Photography.
      </figcaption>
    </figure>
  );
}
