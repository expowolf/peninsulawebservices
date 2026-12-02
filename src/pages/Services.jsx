import { Globe, Bot, MapPin, Check, ArrowRight } from 'lucide-react';
import Reveal from '../components/Reveal.jsx';
import Photo from '../components/Photo.jsx';

const services = [
  {
    icon: Globe,
    title: 'Custom Web Design',
    desc: 'We build websites from scratch for your business — not templates. Fast, mobile-friendly, and optimized for Google.',
    features: ['Mobile-first design', 'Fast load times', 'SEO-ready', 'Easy to maintain'],
    img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    alt: 'Developer workspace with code on screen',
  },
  {
    icon: Bot,
    title: 'AI & Automation',
    desc: 'Smart tools that answer customer questions, send emails, and handle the busywork so you can focus on your business.',
    features: ['Customer chatbots', 'Email automation', 'Lead capture', 'Custom tools'],
    img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&q=80',
    alt: 'Abstract neural network visualization',
  },
  {
    icon: MapPin,
    title: 'Local Marketing',
    desc: 'Get found on Google Maps, manage reviews, and run campaigns that work — in any market.',
    features: ['Google optimization', 'Local SEO', 'Reviews management', 'Analytics'],
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    alt: 'Marketing analytics dashboard on a laptop',
  },
];

export default function Services() {
  return (
    <div className="page">
      <Reveal className="max-w-3xl mb-14">
        <span className="eyebrow">Services</span>
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Three services. One goal: more customers.
        </h1>
        <p className="text-lg text-neutral-400">
          Everything we do is focused on helping your business get found and grow online.
        </p>
      </Reveal>

      <div className="grid md:grid-cols-3 gap-6">
        {services.map(({ icon: Icon, title, desc, features, img, alt }, i) => (
          <Reveal key={title} delay={i * 100}>
            <div className="card group h-full flex flex-col overflow-hidden">
              {/* Photo header */}
              <div className="relative h-44 overflow-hidden border-b border-neutral-800">
                <Photo src={img} alt={alt} priority={i === 0} />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
                <div className="absolute bottom-4 left-5 w-11 h-11 bg-black/70 backdrop-blur-sm border border-steel-600/40 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-steel-400" />
                </div>
              </div>

              <div className="p-8 flex flex-col flex-1">
                <h2 className="text-xl font-bold mb-3">{title}</h2>
                <p className="text-neutral-400 mb-6 leading-relaxed">{desc}</p>
                <ul className="mt-auto space-y-2.5 pt-6 border-t border-neutral-800">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-neutral-300">
                      <Check className="w-4 h-4 text-steel-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="group relative mt-14 overflow-hidden border border-neutral-800">
          <Photo
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80"
            alt="Team planning a project together"
            className="opacity-25 group-hover:opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/50" />
          <div className="relative p-10 md:p-16 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Not sure what you need?</h2>
            <p className="text-neutral-300 mb-7 max-w-lg mx-auto">
              That's okay. Reach out and we'll figure out the right fit for your business together.
            </p>
            <a href="#/contact" className="btn-primary group/btn">
              Get a Free Quote
              <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
            </a>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
