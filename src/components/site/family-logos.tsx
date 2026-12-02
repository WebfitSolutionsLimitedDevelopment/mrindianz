/* eslint-disable @next/next/no-img-element */

/**
 * Producer credit: Rhythm House Events & Films in the lead position, with Miss IndiaNZ and
 * Miss India South Pacific alongside as events from the same team. Three equal tiles, same
 * height and alignment. Each logo keeps its official colours on the plate it was designed for
 * (Miss IndiaNZ has white lettering, so it sits on navy).
 */
const LOGOS = [
  { src: "/brand/family/rhythm-house.webp", alt: "Rhythm House Events & Films", w: 300, h: 203, plate: "bg-white border-gold/60", label: "Producer", lead: true },
  { src: "/brand/family/miss-indianz.webp", alt: "Miss IndiaNZ", w: 320, h: 172, plate: "bg-[#0b1430] border-white/20", label: "Same team", lead: false },
  { src: "/brand/family/miss-india-south-pacific.webp", alt: "Miss India South Pacific", w: 160, h: 231, plate: "bg-white border-white/20", label: "Same team", lead: false },
];

export function FamilyLogos() {
  return (
    <ul aria-label="Produced by Rhythm House Events & Films, the team behind Miss IndiaNZ and Miss India South Pacific" className="grid grid-cols-3 gap-2.5 sm:gap-4">
      {LOGOS.map((l) => (
        <li key={l.alt} className="flex flex-col">
          <p className={`mb-2 text-center text-[9px] font-semibold uppercase tracking-[0.22em] sm:text-[10px] sm:tracking-[0.28em] ${l.lead ? "text-gold" : "text-mist"}`}>{l.label}</p>
          <div className={`flex h-24 items-center justify-center rounded-2xl border p-2.5 sm:h-32 sm:p-4 ${l.plate} ${l.lead ? "shadow-[0_0_40px_-18px_rgba(212,175,55,.7)]" : ""}`}>
            <img src={l.src} alt={l.alt} width={l.w} height={l.h} loading="lazy" className="max-h-full max-w-full object-contain" />
          </div>
        </li>
      ))}
    </ul>
  );
}
