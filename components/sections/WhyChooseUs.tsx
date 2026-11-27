'use client';

import { motion } from 'framer-motion';
import { EventManagementWhyChooseUsData } from '@/types/templates.types';

interface WhyChooseUsProps {
  data: EventManagementWhyChooseUsData;
}

const ROMAN = ['I', 'II', 'III', 'IV'];
const EASE = [0.22, 1, 0.36, 1] as const;

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  return (
    <section
      id="why-choose-us"
      className="w-full py-8 lg:py-14 bg-[var(--color-primary)] text-[#FFFBEC]"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="text-center mb-8 lg:mb-10"
        >
          <span className="inline-block text-xs font-light uppercase tracking-[0.24em] text-[var(--color-accent)] mb-3">
            {data.eyebrow}
          </span>
          <h2 className="font-display-title text-4xl sm:text-5xl font-normal leading-[1.02] text-[#FFFBEC] capitalize max-w-2xl mx-auto">
            {data.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="lg:col-span-7 relative z-10 rounded-2xl bg-[var(--color-bg-main)] text-[var(--color-heading)] p-7 sm:p-10 shadow-2xl border border-[var(--color-border)]"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 mb-6 border-b border-[var(--color-border)]">
              <p className="text-sm font-light text-[var(--color-text)] max-w-md">
                {data.description}
              </p>
              <div className="text-right shrink-0">
                <p className="font-display-title text-3xl sm:text-4xl font-normal text-[var(--color-heading)]">
                  {data.highlightValue}
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent)]">
                  {data.highlightLabel}
                </p>
              </div>
            </div>

            <div className="divide-y divide-[var(--color-border)]">
              {data.features.map((feat, idx) => (
                <div
                  key={feat.id}
                  className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <span className="sm:col-span-1 font-display-title text-lg text-[var(--color-accent)]">
                    {ROMAN[idx] ?? feat.number}
                  </span>
                  <h3 className="sm:col-span-5 font-display-title text-xl font-medium text-[var(--color-heading)]">
                    {feat.title}
                  </h3>
                  <p className="sm:col-span-6 text-xs sm:text-sm font-light leading-relaxed text-[var(--color-text-muted)]">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="lg:col-span-5 lg:-ml-8 relative"
          >
            <div className="rounded-xl overflow-hidden border-4 border-[#FFFBEC]/90 shadow-2xl transition-transform duration-500 lg:rotate-2 hover:rotate-0">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={data.primaryImage}
                  alt={data.primaryImageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
