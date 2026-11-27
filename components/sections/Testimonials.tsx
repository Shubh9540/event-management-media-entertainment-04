'use client';

import { useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { EventManagementTestimonialsData } from '@/types/templates.types';

interface TestimonialsProps {
  data: EventManagementTestimonialsData;
}

const DESKTOP_VISIBLE_COUNT = 2;
const ROMAN = ['I', 'II', 'III', 'IV'];
const EASE = [0.22, 1, 0.36, 1] as const;

export function Testimonials({ data }: TestimonialsProps) {
  const isSlider = data.items.length > DESKTOP_VISIBLE_COUNT;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: isSlider,
    align: 'start',
    slidesToScroll: 1,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || !isSlider) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, isSlider, onSelect]);

  return (
    <section
      id="testimonials"
      className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] border-t border-[var(--color-border)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center max-w-2xl mx-auto mb-8 lg:mb-10"
        >
          <span className="inline-block text-xs font-light uppercase tracking-[0.24em] text-[var(--color-accent)] mb-3">
            {data.eyebrow}
          </span>
          <h2 className="font-display-title text-4xl sm:text-5xl font-normal leading-[1.02] text-[var(--color-heading)] capitalize mb-3">
            {data.title}
          </h2>
          <p className="text-sm sm:text-base font-light text-[var(--color-text)]">
            {data.description}
          </p>
        </motion.div>

        {isSlider && (
          <div className="flex items-center justify-center gap-3 mb-8">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label={data.prevLabel}
              className="w-10 h-10 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-soft)] text-[var(--color-heading)] flex items-center justify-center transition-colors hover:bg-[var(--color-primary)] hover:text-white"
            >
              <FiArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label={data.nextLabel}
              className="w-10 h-10 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-soft)] text-[var(--color-heading)] flex items-center justify-center transition-colors hover:bg-[var(--color-primary)] hover:text-white"
            >
              <FiArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {isSlider ? (
          <div>
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex -ml-6">
                {data.items.map((item, idx) => (
                  <div
                    key={item.id}
                    className="pl-6 flex-[0_0_100%] lg:flex-[0_0_50%] min-w-0"
                  >
                    <TestimonialCard item={item} roman={ROMAN[idx] ?? String(idx + 1)} />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-center gap-2 mt-8">
              {data.items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => emblaApi?.scrollTo(idx)}
                  aria-label={item.author}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    selectedIndex === idx
                      ? 'w-7 bg-[var(--color-primary)]'
                      : 'w-2 bg-[var(--color-border)]'
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          <div
            className={`grid grid-cols-1 gap-6 ${
              data.items.length === 1 ? 'max-w-2xl mx-auto' : 'lg:grid-cols-2'
            }`}
          >
            {data.items.map((item, idx) => (
              <TestimonialCard
                key={item.id}
                item={item}
                roman={ROMAN[idx] ?? String(idx + 1)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function TestimonialCard({
  item,
  roman,
}: {
  item: EventManagementTestimonialsData['items'][number];
  roman: string;
}) {
  return (
    <article className="h-full rounded-xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-7 sm:p-9 flex flex-col justify-between gap-6">
      <div>
        <div className="flex items-center justify-between mb-5">
          <span className="font-display-title text-2xl text-[var(--color-accent)]">
            {roman}
          </span>
          <span className="text-[11px] font-light uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
            {item.eventType}
          </span>
        </div>
        <blockquote className="font-display-title text-xl sm:text-2xl font-normal leading-[1.38] text-[var(--color-heading)]">
          “{item.quote}”
        </blockquote>
      </div>

      <div className="flex items-center gap-4 pt-5 border-t border-[var(--color-border)]">
        <img
          src={item.avatar}
          alt={item.avatarAlt}
          className="w-11 h-11 rounded-full object-cover border border-[var(--color-border)] shrink-0"
        />
        <div>
          <p className="text-sm font-semibold text-[var(--color-heading)]">{item.author}</p>
          <p className="text-xs font-light text-[var(--color-text-muted)]">{item.role}</p>
        </div>
      </div>
    </article>
  );
}
