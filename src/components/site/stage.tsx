import { cn } from "@/lib/cn";

/**
 * Theatrical stage backdrop: moving spotlight beams, drifting gold dust and a floor glow.
 * Pure CSS (no stock imagery). Respects prefers-reduced-motion via global CSS.
 * If `image` is provided (organiser-approved photo), it is shown under a cinematic grade instead.
 */
export function StageBackdrop({ image, video, className, intensity = "full" }: { image?: string | null; video?: string | null; className?: string; intensity?: "full" | "soft" }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden bg-ink", className)}>
      {video ? (
        <video className="absolute inset-0 h-full w-full object-cover opacity-70" src={video} autoPlay muted loop playsInline poster={image ?? undefined} />
      ) : image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt="" className={cn("absolute inset-0 h-full w-full object-cover", intensity === "full" ? "opacity-80" : "opacity-55")} fetchPriority={intensity === "full" ? "high" : "auto"} loading={intensity === "full" ? "eager" : "lazy"} />
      ) : null}
      {(image || video) && (
        <>
          {/* colour grade: plum stage wash + gold floor */}
          <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(30,58,138,.40)_0%,transparent_45%,rgba(212,175,55,.16)_100%)] mix-blend-soft-light" />
          <div className="absolute -top-24 left-[18%] h-[130%] w-[22rem] origin-top animate-beam bg-[linear-gradient(180deg,rgba(245,196,90,.22),rgba(245,196,90,0)_75%)] blur-2xl [clip-path:polygon(42%_0,58%_0,100%_100%,0_100%)]" />
        </>
      )}

      {!image && !video && (
        <>
          {/* back curtain warmth */}
          <div className="absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_0%,#16285a_0%,#060c20_60%)]" />
          {/* spotlight beams */}
          <div className="absolute -top-24 left-[18%] h-[130%] w-[22rem] origin-top animate-beam bg-[linear-gradient(180deg,rgba(245,196,90,.32),rgba(245,196,90,0)_75%)] blur-2xl [clip-path:polygon(42%_0,58%_0,100%_100%,0_100%)]" />
          <div className="absolute -top-24 right-[16%] h-[130%] w-[22rem] origin-top animate-beam bg-[linear-gradient(180deg,rgba(255,240,210,.22),rgba(255,240,210,0)_75%)] blur-2xl [animation-delay:-4s] [clip-path:polygon(42%_0,58%_0,100%_100%,0_100%)]" />
          {intensity === "full" && (
            <div className="absolute -top-24 left-1/2 h-[120%] w-[28rem] -translate-x-1/2 origin-top bg-[linear-gradient(180deg,rgba(245,196,90,.18),rgba(245,196,90,0)_70%)] blur-3xl [clip-path:polygon(40%_0,60%_0,100%_100%,0_100%)]" />
          )}
          {/* gold dust */}
          <div className="absolute inset-x-0 top-0 h-[200%] animate-drift opacity-70 [background-image:radial-gradient(1.5px_1.5px_at_12%_18%,#f5c45a,transparent),radial-gradient(1px_1px_at_27%_62%,#fff2cf,transparent),radial-gradient(1.5px_1.5px_at_44%_33%,#e3ad3c,transparent),radial-gradient(1px_1px_at_61%_78%,#f5c45a,transparent),radial-gradient(2px_2px_at_73%_22%,#f7d17a,transparent),radial-gradient(1px_1px_at_86%_55%,#fff2cf,transparent),radial-gradient(1.5px_1.5px_at_93%_8%,#e3ad3c,transparent)] [background-size:520px_520px]" />
          {/* stage floor glow */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(60%_60%_at_50%_100%,rgba(227,173,60,.22),transparent_70%)]" />
        </>
      )}
      {/* cinematic grade + vignette */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,12,32,.6)_0%,rgba(6,12,32,.2)_35%,rgba(6,12,32,.55)_75%,#060c20_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_40%,transparent_55%,rgba(0,0,0,.65)_100%)]" />
      <div className="grain absolute inset-0" />
    </div>
  );
}

/**
 * A designed visual that holds the place of a photograph until the organiser supplies one.
 * Spotlit black-and-gold panel with the koru; when `image` is set it becomes a graded photo frame.
 */
export function StagePanel({ image, alt = "", kicker, title, className }: { image?: string | null; alt?: string; kicker?: string; title?: string; className?: string }) {
  return (
    <figure className={cn("on-dark group relative isolate overflow-hidden rounded-[1.75rem] border border-gold/25 bg-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,.95)]", className)}>
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-1000 group-hover:scale-105" />
      ) : (
        <>
          <StageBackdrop intensity="soft" />
          <KoruMark className="absolute left-1/2 top-[42%] w-[62%] -translate-x-1/2 -translate-y-1/2 opacity-90 drop-shadow-[0_0_40px_rgba(245,196,90,.35)] transition duration-1000 group-hover:scale-105" />
        </>
      )}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(6,12,32,.92)_100%)]" />
      <div aria-hidden className="absolute inset-3 rounded-[1.35rem] border border-gold/15" />
      {(kicker || title) && (
        <figcaption className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
          {kicker && <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-gold">{kicker}</p>}
          {title && <p className="mt-2 font-display text-2xl leading-tight text-white sm:text-3xl">{title}</p>}
        </figcaption>
      )}
    </figure>
  );
}

/** Oversized outlined words drifting across a gold-lit band — a typographic "photo" moment. */
export function StatementBand({ words, image }: { words: string[]; image?: string }) {
  const row = [...words, ...words];
  return (
    <div aria-hidden className="relative overflow-hidden border-y border-gold/30 bg-ink py-12 sm:py-16">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {image && <img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-75" />}
      <div className="absolute inset-0 bg-[radial-gradient(70%_160%_at_50%_50%,rgba(6,12,32,.1),rgba(6,12,32,.7)_85%)]" />
      <div className="relative flex w-max animate-marquee gap-12 whitespace-nowrap font-display text-[4.5rem] italic leading-none sm:text-[8rem] lg:text-[10rem]">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-12">
            <span className={i % 2 ? "text-foil" : "text-outline-gold"}>{w}</span>
            <span className="text-3xl not-italic text-gold/50 sm:text-5xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** The koru from the approved logo, used as a decorative watermark. */
export function KoruMark({ className }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/koru.png" alt="" aria-hidden className={cn("pointer-events-none select-none", className)} />;
}
