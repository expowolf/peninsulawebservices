import { lazy, Suspense } from 'react';
import { ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import Photo from '../components/Photo.jsx';

// framer-motion-backed bento; only loads on /about
const BentoGrid = lazy(() => import('../components/BentoGrid.jsx'));

const process = [
  {
    step: '01',
    title: 'Discovery',
    desc: 'We learn your business, your customers, and what actually drives revenue.',
    img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80',
    alt: 'Two people discussing a project at a table',
  },
  {
    step: '02',
    title: 'Build',
    desc: 'Design and development in tight loops, with AI accelerating the busywork.',
    img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80',
    alt: 'Code on a monitor during development',
  },
  {
    step: '03',
    title: 'Launch & grow',
    desc: 'We ship, measure, and keep tuning for search and conversions.',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    alt: 'Analytics charts showing growth',
  },
];

export default function About() {
  return (
    <div className="page">
      {/* Intro: copy beside a tall portrait image */}
      <div className="grid lg:grid-cols-5 gap-10 lg:gap-14 items-center mb-16">
        <Reveal className="lg:col-span-3">
          <span className="eyebrow">About Us</span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            Independent studio. Modern solutions.
          </h1>
          <div className="space-y-5 text-lg text-neutral-400 leading-relaxed">
            <p>
              Peninsula Web Services is an independent web studio serving businesses across{' '}
              <strong className="text-white">the United States</strong>. We build high-performance
              websites and AI tools for businesses that want to look exceptional and perform even better.
            </p>
            <p>
              Our founder completed formal marketing training at <strong className="text-white">NWTC</strong>,
              so every site we build is engineered not just to look good, but to
              <strong className="text-white"> bring in customers</strong>. You work directly with the person
              building your site — no account managers, no offshore handoffs.
            </p>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-2">
          <div className="group relative h-80 lg:h-[26rem] overflow-hidden border border-neutral-800 hover:border-steel-600 transition-colors">
            <Photo
              src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=900&q=80"
              alt="Working on a website at a desk"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-steel-400">
                Remote by design
              </p>
              <p className="text-white font-display font-bold text-lg mt-1">
                Hands-on from anywhere in the country.
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Bento — replaces the old team image + animated backdrop */}
      <Reveal className="mb-16">
        <Suspense fallback={<div className="h-[500px]" />}>
          <BentoGrid />
        </Suspense>
      </Reveal>

      {/* How we work */}
      <Reveal className="max-w-2xl mb-8">
        <span className="eyebrow">How We Work</span>
        <h2 className="text-3xl md:text-4xl font-bold">Three steps, start to launch.</h2>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-4 mb-16">
        {process.map(({ step, title, desc, img, alt }, i) => (
          <Reveal key={step} delay={i * 90}>
            <article className="group relative h-72 overflow-hidden border border-neutral-800 hover:border-steel-600 transition-colors">
              <Photo src={img} alt={alt} />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />
              <div className="relative h-full flex flex-col justify-end p-6">
                <span className="font-display text-steel-400 text-sm font-bold tracking-[0.2em]">
                  {step}
                </span>
                <h3 className="font-display text-xl font-bold text-white mt-1">{title}</h3>
                <p className="text-sm text-neutral-400 mt-1.5 leading-relaxed">{desc}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="text-center">
          <a href="#/contact" className="btn-primary group">
            Let's Work Together
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </Reveal>
    </div>
  );
}
