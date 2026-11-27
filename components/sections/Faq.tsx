'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus } from 'react-icons/fi';
import { EventManagementFaqData } from '@/types/templates.types';

interface FaqProps {
  data: EventManagementFaqData;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Faq({ data }: FaqProps) {
  const [openId, setOpenId] = useState<string | null>(data.items[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="w-full py-8 lg:py-14 bg-[var(--color-primary)] text-[#FFFBEC]"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:col-span-5"
          >
            <div className="mb-8 lg:mb-10">
              <span className="inline-block text-xs font-light uppercase tracking-[0.24em] text-[var(--color-accent)] mb-3">
                {data.eyebrow}
              </span>
              <h2 className="font-display-title text-4xl sm:text-5xl font-normal leading-[1.02] text-[#FFFBEC] capitalize mb-3">
                {data.title}
              </h2>
              <p className="text-sm sm:text-base font-light text-[#FFFBEC]/80">
                {data.description}
              </p>
            </div>

            <div className="rounded-xl overflow-hidden bg-[var(--color-card)] text-[var(--color-heading)] border border-[var(--color-border)]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={data.image}
                  alt={data.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-5 py-4 flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-[0.16em]">
                  {data.badgeTitle}
                </span>
                <span className="text-[var(--color-text-muted)]">{data.badgeSubtitle}</span>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-7 border-t border-white/15 divide-y divide-white/15">
            {data.items.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left group"
                  >
                    <span className="font-display-title text-xl sm:text-2xl font-normal text-[#FFFBEC] transition-colors group-hover:text-[var(--color-accent)]">
                      {item.question}
                    </span>
                    <span
                      className={`w-8 h-8 flex items-center justify-center shrink-0 transition-transform duration-300 text-[#FFFBEC] ${
                        isOpen ? 'rotate-45 text-[var(--color-accent)]' : 'rotate-0'
                      }`}
                    >
                      <FiPlus className="w-5 h-5" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-8 text-sm sm:text-base font-light leading-relaxed text-[#FFFBEC]/80">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
