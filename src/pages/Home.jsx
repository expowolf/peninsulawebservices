import { lazy, Suspense } from 'react';
import HeroAG from '../components/HeroAG.jsx';
import IndustriesSection from '../components/IndustriesSection.jsx';
import ClaudeCodeMockup from '../components/ClaudeCodeMockup.jsx';
import QuoteSlot from '../components/QuoteSlot.jsx';

// framer-motion is only needed here; lazy chunk.
const ContainerScroll = lazy(() =>
  import('../components/ContainerScroll.jsx').then((m) => ({ default: m.ContainerScroll })),
);

// RETAINED (not rendered): one-time Whop checkout references. Monthly and
// annual billing are no longer offered, so only the one-time product links
// are kept here for future use. The live pricing section is <QuoteSlot />.
//
//   Basic        $250  https://whop.com/peninsula-web-services-299d/basic-website-06         prod_u9mVd9dZAZfyU
//   Professional $350  https://whop.com/peninsula-web-services-299d/proffesional-website     prod_KtNbb0P282YtP
//   Deluxe       $500  https://whop.com/peninsula-web-services-299d/deluxe-website-72        prod_udZC0OtCEXz6a

export default function Home() {
  return (
    <div>
      <HeroAG />
      <IndustriesSection />

      {/* Scroll-animated showcase: AI-assisted development */}
      <section className="bg-black">
        <Suspense fallback={<div className="bg-black h-[600px]" />}>
          <ContainerScroll
            titleComponent={
              <>
                <p className="text-sm uppercase tracking-[0.28em] font-semibold text-steel-400 mb-4">
                  AI-Accelerated Development
                </p>
                <h2 className="text-3xl md:text-[3.25rem] font-bold text-white leading-tight">
                  We build faster, <br />
                  <span className="text-4xl md:text-[5rem] font-bold mt-1 leading-none block bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
                    with AI at our side.
                  </span>
                </h2>
              </>
            }
          >
            <ClaudeCodeMockup />
          </ContainerScroll>
        </Suspense>
      </section>

      <QuoteSlot />
    </div>
  );
}
