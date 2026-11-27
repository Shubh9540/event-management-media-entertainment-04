'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { EventManagementHeroData } from '@/types/templates.types';

interface HeroProps {
  data: EventManagementHeroData;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ data }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slides = data.slides;
  const totalSlides = slides.length;

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (totalSlides <= 1) return;
    const timer = setInterval(handleNext, 6500);
    return () => clearInterval(timer);
  }, [totalSlides, handleNext]);

  const currentSlide = slides[activeIndex] ?? slides[0];

  return (
    <section
      id="hero"
      className="relative w-full min-h-[92vh] pt-28 pb-12 lg:pt-32 lg:pb-16 bg-[var(--color-primary)] overflow-hidden flex flex-col justify-center"
    >
      <div className="absolute inset-0 pointer-events-none opacity-45">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide.id}
            src={currentSlide.image}
            alt={currentSlide.alt}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-[var(--color-primary)]/60" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-8 w-full flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="relative w-full max-w-[680px] rounded-2xl bg-[var(--color-card)] px-6 sm:px-12 pt-14 pb-10 text-center shadow-2xl border border-[var(--color-border)]"
        >
          <div
            aria-hidden="true"
            className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-gradient-to-br from-[#d9ba73] via-[#c5a059] to-[#8f6d2c] shadow-lg flex items-center justify-center border-2 border-[#fffbec]/60"
          >
            <span className="w-7 h-7 rounded-full border border-[#fffbec]/50 flex items-center justify-center text-[10px] font-display-title font-bold text-[#fffbec]">
              M
            </span>
          </div>

          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--color-text-muted)] mb-5">
            {data.badge}
          </p>

          <motion.h1
            initial={{ opacity: 0, filter: 'blur(6px)', y: 16 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
            className="font-display-title text-4xl sm:text-6xl lg:text-[4.25rem] font-normal tracking-tight leading-[0.95] text-[var(--color-heading)] capitalize mb-6"
          >
            {data.titleLine1}{' '}
            <span className="italic text-[var(--color-accent)]">{data.titleHighlight}</span>{' '}
            {data.titleLine2}
          </motion.h1>

          <p className="text-sm sm:text-base font-light leading-relaxed text-[var(--color-text)] max-w-lg mx-auto mb-8">
            {data.description}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 mb-8">
            <Link
              href={data.primaryCtaHref}
              className="rounded-full bg-[var(--color-primary)] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 hover:bg-[var(--color-accent)]"
            >
              {data.primaryCtaLabel}
            </Link>
            <Link
              href={data.secondaryCtaHref}
              className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-heading)] border-b border-[var(--color-heading)] pb-1 transition-colors hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]"
            >
              {data.secondaryCtaLabel}
            </Link>
          </div>

          <div className="pt-5 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--color-text-muted)]">
            <div className="text-center sm:text-left">
              <span className="font-semibold text-[var(--color-heading)]">
                {currentSlide.captionTitle}
              </span>{' '}
              • {currentSlide.captionMeta}
            </div>
            {totalSlides > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={data.prevSlideLabel}
                  className="w-8 h-8 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-heading)] hover:bg-[var(--color-primary)] hover:text-white transition-colors"
                >
                  <FiArrowLeft className="w-3.5 h-3.5" />
                </button>
                <span className="text-[11px] font-medium tracking-widest">
                  0{activeIndex + 1}/0{totalSlides}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={data.nextSlideLabel}
                  className="w-8 h-8 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-heading)] hover:bg-[var(--color-primary)] hover:text-white transition-colors"
                >
                  <FiArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: EASE }}
          className="mt-10 w-full max-w-[820px] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/15 border-y border-white/15"
        >
          {data.stats.map((stat) => (
            <div key={stat.id} className="py-4 px-6 text-center">
              <p className="font-display-title text-3xl font-normal text-[#FFFBEC]">
                {stat.value}
              </p>
              <p className="text-[11px] font-light uppercase tracking-[0.2em] text-[var(--color-accent)] mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
