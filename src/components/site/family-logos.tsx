"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * The organisations behind the event, as an auto-scrolling row (organiser brief, 6 Dec 2026):
 * Rhythm House Events & Films (producer), Tashi Events (associate event producer), Miss IndiaNZ and
 * Miss India South Pacific, plus Webfit Solutions Limited (technology partner). Each heading stays with its logo as one tile. Each logo keeps its
 * official colours on the plate it was designed for (Miss IndiaNZ has white lettering, so it sits on navy).
 * The row pauses on hover/focus and has a pause button (WCAG 2.2.2); with reduced motion it stays still.
 */
const LOGOS = [
  { src: "/brand/family/rhythm-house.webp", alt: "Rhythm House Events & Films", w: 300, h: 203, plate: "bg-white border-gold/60", label: "Producer", lead: true },
  { src: "/brand/family/tashi-events.webp", alt: "Tashi Events", w: 200, h: 206, plate: "bg-white border-gold/60", label: "Associate Event Producer", lead: true },
  { src: "/brand/family/miss-indianz.webp", alt: "Miss IndiaNZ", w: 320, h: 172, plate: "bg-[#0b1430] border-white/20", label: "Same team", lead: false },
  { src: "/brand/family/miss-india-south-pacific.webp", alt: "Miss India South Pacific", w: 160, h: 231, plate: "bg-white border-white/20", label: "Same team", lead: false },
  { src: "/brand/family/webfit-solutions.webp", alt: "Webfit Solutions Limited", w: 240, h: 240, plate: "bg-[#0b1430] border-white/20", label: "Technology Partner", lead: false },
];

function Tile({ l }: { l: (typeof LOGOS)[number] }) {
  return (
    <div className="flex w-40 shrink-0 flex-col sm:w-52">
      <p className={`mb-2 flex min-h-[2.2em] items-end justify-center text-center text-[9px] font-semibold uppercase leading-tight tracking-[0.18em] sm:text-[10px] sm:tracking-[0.24em] ${l.lead ? "text-gold" : "text-mist"}`}>{l.label}</p>
      <div className={`flex h-24 items-center justify-center rounded-2xl border p-2.5 sm:h-32 sm:p-4 ${l.plate} ${l.lead ? "shadow-[0_0_40px_-18px_rgba(212,175,55,.7)]" : ""}`}>
        <img src={l.src} alt={l.alt} width={l.w} height={l.h} loading="lazy" className="max-h-full max-w-full object-contain" />
      </div>
    </div>
  );
}

export function FamilyLogos() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="min-w-0">
      <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul
          aria-label="The organisations behind Mr. IndiaNZ"
          className={`flex w-max animate-[marquee_20s_linear_infinite] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] ${paused ? "[animation-play-state:paused]" : ""}`}
        >
          {[0, 1].map((copy) =>
            LOGOS.map((l) => (
              <li key={`${copy}-${l.alt}`} aria-hidden={copy === 1 || undefined} className="pr-3 sm:pr-4">
                <Tile l={l} />
              </li>
            )),
          )}
        </ul>
      </div>
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-mist hover:text-gold"
        >
          {paused ? <Play className="h-3 w-3" aria-hidden /> : <Pause className="h-3 w-3" aria-hidden />}
          {paused ? "Play logos" : "Pause logos"}
        </button>
      </div>
    </div>
  );
}
