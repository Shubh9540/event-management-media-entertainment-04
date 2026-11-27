'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { EventManagementAboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data: EventManagementAboutUsData;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutUs({ data }: AboutUsProps) {
  return (
    <section
      id="about"
      className="w-full py-8 lg:py-14 bg-[var(--color-primary)] text-[#FFFBEC] border-t border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="lg:col-span-6 flex flex-col items-center text-center px-2 lg:px-6"
          >
            <div className="mb-8 lg:mb-10">
              <span className="inline-block text-xs font-light uppercase tracking-[0.24em] text-[var(--color-accent)] mb-4">
                {data.eyebrow}
              </span>
              <h2 className="font-display-title text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[0.98] text-[#FFFBEC] capitalize">
                {data.title}
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base font-light leading-relaxed text-[#FFFBEC]/85 max-w-lg mb-8">
              <p>{data.description}</p>
              <p>{data.secondaryDescription}</p>
            </div>

            <div className="w-full max-w-md border-t border-white/15 divide-y divide-white/15 mb-8 text-left">
              {data.pillars.map((pillar, idx) => (
                <div key={pillar.id} className="py-4 flex items-start gap-4">
                  <span className="font-display-title text-lg text-[var(--color-accent)] shrink-0">
                    {idx === 0 ? 'I.' : 'II.'}
                  </span>
                  <div>
                    <h3 className="font-display-title text-lg font-medium text-[#FFFBEC]">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-light text-[#FFFBEC]/70 mt-0.5">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href={data.ctaHref}
              className="text-xs font-medium uppercase tracking-[0.2em] text-[#FFFBEC] border-b border-[var(--color-accent)] pb-1 transition-colors hover:text-[var(--color-accent)]"
            >
              {data.ctaLabel}
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="lg:col-span-6 w-full"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-white/15">
              <img
                src={data.image}
                alt={data.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#FFFBEC]/70">
              <span>{data.badgeLabel}</span>
              <span className="font-display-title text-xl text-[var(--color-accent)]">
                {data.badgeValue}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
