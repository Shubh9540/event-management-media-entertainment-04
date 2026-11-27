'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { EventManagementServicesData } from '@/types/templates.types';

interface ServicesProps {
  data: EventManagementServicesData;
}

const DESKTOP_VISIBLE_COUNT = 3;
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];
const EASE = [0.22, 1, 0.36, 1] as const;

export function Services({ data }: ServicesProps) {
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
    <section id="services" className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)]">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="text-center max-w-2xl mx-auto mb-8 lg:mb-10"
        >
          <span className="inline-block text-xs font-light uppercase tracking-[0.24em] text-[var(--color-text-muted)] mb-3">
            {data.eyebrow}
          </span>
          <h2 className="font-display-title text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[0.98] text-[var(--color-heading)] capitalize mb-4">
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
                    className="pl-6 flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333333%] min-w-0"
                  >
                    <ItineraryCard item={item} roman={ROMAN[idx] ?? String(idx + 1)} />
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
                  aria-label={item.title}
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
              data.items.length === 1
                ? 'max-w-md mx-auto'
                : data.items.length === 2
                ? 'md:grid-cols-2 max-w-4xl mx-auto'
                : 'md:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {data.items.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: EASE }}
              >
                <ItineraryCard item={item} roman={ROMAN[idx] ?? String(idx + 1)} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ItineraryCard({
  item,
  roman,
}: {
  item: EventManagementServicesData['items'][number];
  roman: string;
}) {
  return (
    <article className="group h-full flex flex-col rounded-xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <span className="font-display-title text-2xl font-normal text-[var(--color-accent)]">
          {roman}
        </span>
        <span className="text-[11px] font-light uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
          {item.category}
        </span>
      </div>

      <div className="aspect-[16/10] w-full overflow-hidden rounded-lg mb-5">
        <img
          src={item.image}
          alt={item.imageAlt}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>

      <h3 className="font-display-title text-2xl font-medium text-[var(--color-heading)] mb-2">
        {item.title}
      </h3>
      <p className="text-sm font-light leading-relaxed text-[var(--color-text)] mb-6 flex-1">
        {item.description}
      </p>

      <div className="pt-4 border-t border-[var(--color-border)] flex items-center justify-between">
        <span className="text-xs font-medium text-[var(--color-text-muted)]">
          {item.capacity}
        </span>
        <Link
          href={item.ctaHref}
          className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heading)] border-b border-[var(--color-heading)] pb-0.5 transition-colors group-hover:text-[var(--color-accent)] group-hover:border-[var(--color-accent)]"
        >
          {item.ctaLabel}
        </Link>
      </div>
    </article>
  );
}
