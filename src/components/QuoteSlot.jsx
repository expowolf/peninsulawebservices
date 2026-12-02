import { ArrowRight } from 'lucide-react';

/**
 * A single, never-stopping slot machine for the pricing section.
 * Each reel is a strip of digits 0-9 (plus a repeated 0) scrolling on a pure
 * CSS loop, so it spins forever without JS timers. Staggered durations make
 * the reels look independent, like a real slot.
 */
function Reel({ duration }) {
  const digits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
  return (
    <span
      className="relative inline-block overflow-hidden align-baseline"
      style={{
        height: '1em',
        width: '0.68em',
        // Feather the top/bottom edges so digits entering and leaving the
        // window fade out instead of being sliced off by a hard crop.
        maskImage:
          'linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%)',
      }}
      aria-hidden="true"
    >
      <span
        className="absolute left-0 top-0 flex flex-col tabular-nums"
        style={{ animation: `slot-reel ${duration}s linear infinite` }}
      >
        {digits.map((d, i) => (
          <span key={i} style={{ height: '1em', lineHeight: '1em' }}>
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function QuoteSlot() {
  return (
    <section
      id="pricing"
      className="relative py-24 md:py-32 bg-neutral-950 border-y border-neutral-800 overflow-hidden"
    >
      {/* Subtle grid + steel glow */}
      <div
        className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(84,120,176,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(84,120,176,.5)_1px,transparent_1px)] [background-size:44px_44px]"
        aria-hidden="true"
      />
      <div
        className="absolute left-1/2 -translate-x-1/2 -top-24 w-[36rem] h-[36rem] rounded-full bg-steel-500/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative container-x text-center">
        <p className="eyebrow">Pricing</p>

        {/* The slot — spins forever */}
        <div
          className="font-display font-bold text-white leading-none my-6 flex items-baseline justify-center"
          style={{ fontSize: 'clamp(4rem, 14vw, 10rem)' }}
          role="img"
          aria-label="Pricing varies by project"
        >
          <span className="text-steel-400 mr-1">$</span>
          <span className="slot-reels">
            <Reel duration={0.9} />
            <Reel duration={1.25} />
            <Reel duration={1.05} />
          </span>
          <span className="slot-static tracking-[0.05em]" aria-hidden="true">
            ???
          </span>
        </div>

        <h2
          className="font-display font-bold tracking-tight text-white"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          Get Your Quote Today
        </h2>

        <p className="text-neutral-400 text-lg mt-5 max-w-xl mx-auto leading-relaxed">
          Every project is scoped to your business — no cookie-cutter packages. Tell us
          what you need and we'll send a fixed, all-in price within 24 hours.
        </p>

        <a
          href="#/contact"
          className="inline-flex items-center justify-center gap-2 mt-10 px-8 py-4 text-sm font-semibold
                     bg-white text-black border border-white
                     hover:bg-steel-400 hover:border-steel-400 hover:text-white
                     transition-all active:scale-[0.98] group"
        >
          Get Your Free Quote
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </a>

        <p className="text-xs text-neutral-500 mt-5">
          Free consultation · No obligation · 24-hour response
        </p>
      </div>
    </section>
  );
}
