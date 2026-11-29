import React, { useRef, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES_PRICING } from '../data/portfolioData';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STEPS = ['Talk', 'Plan', 'Build', 'Deliver'];

export const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // people who turn animations off in their system settings just see the finished section
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        })
        .fromTo(titleRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' })
        .fromTo(
          '.service-item',
          { y: 25, opacity: 0, x: -10 },
          { y: 0, opacity: 1, x: 0, duration: 0.45, stagger: 0.07, ease: 'back.out(1.4)' },
          '-=0.2'
        )
        .fromTo(
          '.service-step',
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.08, ease: 'power3.out' },
          '-=0.1'
        )
        .fromTo('.service-cta', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }, '-=0.1');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full text-gray-100 py-20 px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden border-t border-white/5"
    >
      {/* Section Title */}
      <div ref={titleRef} className="flex flex-col items-center text-center mb-12 z-10">
        <span className="text-[#a31515] font-bold uppercase text-[10px] md:text-xs tracking-[0.2em] mb-2 flex items-center gap-1.5">
          <img src="/assets/icon.svg" alt="" aria-hidden="true" className="w-4 h-4 object-contain" />
          What I Do
        </span>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight uppercase text-white">MY SERVICES.</h2>
        <div className="w-12 h-1 bg-[#a31515] mt-2 rounded-full" />
        <p className="mt-4 max-w-md text-sm md:text-base text-gray-400">
          Got an idea or a broken device? I&apos;ll build it or fix it.
        </p>
      </div>

      {/* Service cards (skill-slot / skill-card reuse the slow lift + red glow from the Skills section) */}
      <ul className="grid-blur relative list-none p-0 m-0 w-full max-w-4xl grid grid-cols-1 gap-3 md:flex md:flex-col md:gap-5 z-10">
        {SERVICES_PRICING.map((service, i) => (
          <li key={service.id} className="service-item skill-slot">
            <a
              href="#contact"
              aria-label={`${service.title}: get in touch`}
              className="skill-card glass glass-grid-card group relative flex w-full flex-col items-start gap-3 p-4 pr-14 md:flex-row md:items-center md:gap-6 md:p-5 md:pr-5 rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[#FF1238]"
            >
              {/* Index */}
              <span className="glass-chip shrink-0 w-7 h-7 md:w-11 md:h-11 rounded-full flex items-center justify-center text-[10px] md:text-sm font-black tabular-nums text-gray-200 group-hover:text-white">
                {String(i + 1).padStart(2, '0')}
              </span>

              {/* Name + description + best-for */}
              <div className="flex-1 min-w-0 flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
                <div className="min-w-0">
                  <h3 className="font-bold text-base md:text-xl text-gray-100 group-hover:text-[#ff334b] transition-colors duration-700">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs md:text-sm text-gray-400 leading-snug max-w-md">{service.description}</p>
                  {service.featured && (
                    <span className="glass-chip-red inline-block mt-2 text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white">
                      Specialty
                    </span>
                  )}
                </div>

                <div className="md:text-right shrink-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-gray-500 mb-1">
                    Best for
                  </span>
                  <span className="glass-chip inline-block text-xs md:text-sm font-black px-3 py-1 md:px-3.5 rounded-full text-gray-100 group-hover:text-white">
                    {service.bestFor}
                  </span>
                </div>
              </div>

              {/* Arrow */}
              <span
                aria-hidden="true"
                className="glass-chip shrink-0 absolute right-3 top-3 w-8 h-8 md:static md:w-11 md:h-11 rounded-full flex items-center justify-center text-gray-300
                  group-hover:[background-image:linear-gradient(145deg,rgba(255,51,75,0.6),rgba(163,21,21,0.45))]
                  group-hover:border-[rgba(255,130,148,0.45)] group-hover:text-white"
              >
                <ArrowUpRight
                  className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                />
              </span>
            </a>
          </li>
        ))}
      </ul>

      {/* How it works */}
      <ol
        aria-label="How it works"
        className="relative list-none p-0 m-0 mt-14 flex flex-wrap items-center justify-center gap-x-2 gap-y-3 z-10"
      >
        {STEPS.map((step, i) => (
          <li key={step} className="service-step flex items-center gap-2">
            <span className="glass-chip flex items-center gap-2 text-[11px] md:text-xs font-black uppercase tracking-wider px-4 py-2 rounded-full text-gray-200">
              <span className="text-[#ff334b]">{String(i + 1).padStart(2, '0')}</span>
              {step}
            </span>
            {i < STEPS.length - 1 && (
              <span aria-hidden="true" className="text-gray-600">
                →
              </span>
            )}
          </li>
        ))}
      </ol>

      <p className="mt-8 w-full max-w-4xl text-center text-[11px] md:text-xs text-gray-500 leading-relaxed z-10">
        Every project starts with a chat. Tell me what you need.
      </p>

      <a
        href="#contact"
        className="service-cta tech-btn relative mt-5 z-10 text-xs md:text-sm font-black uppercase tracking-[0.18em] px-7 py-3 rounded-full text-gray-100"
      >
        Let&apos;s Chat
      </a>
    </section>
  );
};