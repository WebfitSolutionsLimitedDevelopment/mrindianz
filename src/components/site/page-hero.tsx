import type { ReactNode } from "react";
import { KoruMark, StageBackdrop } from "./stage";
import { STOCK } from "@/lib/content/stock";

/** Dark cinematic banner used at the top of every inner page. */
export function PageHero({ eyebrow, title, intro, children, image = STOCK.skyline }: { eyebrow?: string; title: ReactNode; intro?: ReactNode; children?: ReactNode; image?: string | null }) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink pb-20 pt-36 text-ivory sm:pb-28 sm:pt-48">
      <StageBackdrop image={image} />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,12,32,.92)_0%,rgba(6,12,32,.55)_55%,rgba(6,12,32,.2)_100%)]" />
      <KoruMark className="absolute -right-24 top-1/2 w-[34rem] -translate-y-1/2 opacity-[0.07] sm:-right-10 sm:w-[44rem]" />
      <div className="container-x relative">
        {eyebrow && (
          <p className="eyebrow eyebrow-dark mb-6 flex animate-rise items-center gap-4">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold" aria-hidden />
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-4xl animate-rise text-[2.9rem] leading-[1.02] text-white [animation-delay:80ms] sm:text-7xl lg:text-[5.5rem]">{title}</h1>
        <div className="rule-gold mt-8 animate-rise [animation-delay:120ms]" />
        {intro && <div className="mt-8 max-w-2xl animate-rise text-base leading-relaxed text-white/80 [animation-delay:160ms] sm:text-lg">{intro}</div>}
        {children && <div className="mt-9 animate-rise [animation-delay:220ms]">{children}</div>}
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
    </section>
  );
}
