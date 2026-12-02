import Reveal from './Reveal.jsx';
import { ArrowUpRight } from 'lucide-react';

/**
 * Nationwide industries showcase with real photography (Unsplash).
 * Replaces the former Door County map section.
 */
const industries = [
  {
    label: 'Restaurants & Hospitality',
    desc: 'Menus, reservations, and reviews that fill tables.',
    img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    span: 'lg:col-span-2',
  },
  {
    label: 'Retail & E-commerce',
    desc: 'Storefronts that convert browsers into buyers.',
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80',
    span: '',
  },
  {
    label: 'Professional Services',
    desc: 'Credibility-first sites for firms and consultants.',
    img: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
    span: '',
  },
  {
    label: 'Trades & Contractors',
    desc: 'Lead-capture built for high-intent local search.',
    img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=80',
    span: 'lg:col-span-2',
  },
];

export default function IndustriesSection() {
  return (
    <section id="products" className="py-20 md:py-28 bg-neutral-950 border-y border-neutral-800">
      <div className="container-x">
        <Reveal className="max-w-2xl mb-12">
          <p className="eyebrow">Who We Build For</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold">
            Serving businesses nationwide.
          </h2>
          <p className="text-neutral-400 mt-4 text-lg">
            From single-location shops to multi-state operations — we partner with clients
            across the country, working remotely with the same hands-on attention.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {industries.map(({ label, desc, img, span }, i) => (
            <Reveal key={label} delay={i * 90} className={span}>
              <article className="group relative h-72 overflow-hidden border border-neutral-800 hover:border-steel-600 transition-colors">
                <img
                  src={img}
                  alt={label}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-45 grayscale group-hover:opacity-70 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="relative h-full flex flex-col justify-end p-6">
                  <h3 className="font-display text-xl font-bold text-white">{label}</h3>
                  <p className="text-sm text-neutral-400 mt-1">{desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <a
            href="#/services"
            className="inline-flex items-center gap-1.5 mt-8 text-sm font-semibold text-white hover:gap-2.5 transition-all"
          >
            Explore all services <ArrowUpRight className="w-4 h-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
