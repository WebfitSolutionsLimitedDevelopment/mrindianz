/* eslint-disable @next/next/no-img-element */

/**
 * Producer credit: Rhythm House Events & Films in the lead position, with Miss IndiaNZ and
 * Miss India South Pacific alongside as events from the same team.
 * Logos are shown as supplied on their own plates so each stays legible on the navy page.
 * The Miss India South Pacific tile is a typeset placeholder until the official logo file arrives.
 */
export function FamilyLogos({ compact = false }: { compact?: boolean }) {
  const plate = "flex items-center justify-center rounded-2xl border";
  return (
    <ul aria-label="Produced by Rhythm House Events & Films, the team behind Miss IndiaNZ and Miss India South Pacific" className="grid grid-cols-2 gap-3 sm:grid-cols-[1.35fr_1fr_1fr] sm:gap-4">
      <li className="col-span-2 sm:col-span-1">
        <p className="mb-2 text-center text-[10px] font-semibold uppercase tracking-[0.28em] text-gold sm:text-left">Producer</p>
        <div className={`${plate} border-gold/60 bg-white px-6 ${compact ? "h-24" : "h-28 sm:h-32"} shadow-[0_0_40px_-18px_rgba(212,175,55,.7)]`}>
          <img src="/brand/family/rhythm-house.webp" alt="Rhythm House Events & Films" width={300} height={203} className="h-[78%] w-auto object-contain" loading="lazy" />
        </div>
      </li>
      <li>
        <p className="mb-2 text-center text-[10px] font-semibold uppercase tracking-[0.28em] text-mist sm:text-left">Same team</p>
        <div className={`${plate} border-white/15 bg-[#0b1430] px-4 ${compact ? "h-24" : "h-28 sm:h-32"}`}>
          <img src="/brand/family/miss-indianz.webp" alt="Miss IndiaNZ" width={320} height={172} className="h-[72%] w-auto object-contain" loading="lazy" />
        </div>
      </li>
      <li>
        <p className="mb-2 text-center text-[10px] font-semibold uppercase tracking-[0.28em] text-mist sm:text-left">Same team</p>
        <div className={`${plate} border-white/15 bg-[#0b1430] px-4 text-center ${compact ? "h-24" : "h-28 sm:h-32"}`} role="img" aria-label="Miss India South Pacific">
          <span aria-hidden className="font-display leading-tight text-gold-bright">
            <span className="block text-[1.35rem] italic sm:text-2xl">Miss India</span>
            <span className="block text-[10px] font-sans font-semibold uppercase tracking-[0.3em] text-white/90 sm:text-[11px]">South Pacific</span>
          </span>
        </div>
      </li>
    </ul>
  );
}
