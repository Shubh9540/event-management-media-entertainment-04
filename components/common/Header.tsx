'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiArrowUpRight } from 'react-icons/fi';
import { EventManagementHeaderData } from '@/types/templates.types';

interface HeaderProps {
  data: EventManagementHeaderData;
}

export function Header({ data }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 w-full px-4 lg:px-8 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-[1280px] mx-auto rounded-full border transition-all duration-300 px-5 lg:px-8 h-16 flex items-center justify-between gap-6 ${
          scrolled
            ? 'bg-[var(--color-primary)]/90 backdrop-blur-md border-white/20 shadow-xl'
            : 'bg-[var(--color-primary)]/55 backdrop-blur-sm border-white/15'
        }`}
      >
        <Link
          href="/#hero"
          className="flex items-center shrink-0 focus:outline-none"
          aria-label={data.logoAlt}
        >
          <img
            src={data.logo}
            alt={data.logoAlt}
            className="h-11 lg:h-12 w-auto object-contain"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
          {data.navLinks.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative py-1 text-[13px] font-light tracking-wide text-[#FFFBEC] transition-opacity hover:opacity-75"
            >
              <span>{item.label}</span>
              <span className="absolute left-0 -bottom-0.5 h-[1px] w-0 bg-[var(--color-accent)] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href={data.ctaHref}
            className="inline-flex items-center gap-2 rounded-full bg-[#FFFBEC] px-5 py-2 text-xs font-semibold tracking-wide text-[var(--color-primary)] transition-all duration-300 hover:bg-[var(--color-accent)] hover:text-white"
          >
            <span>{data.ctaLabel}</span>
            <FiArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? data.closeMenuLabel : data.mobileMenuLabel}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/25 text-[#FFFBEC]"
        >
          {mobileOpen ? <FiX className="w-4 h-4" /> : <FiMenu className="w-4 h-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.5, 0, 0.75, 0] }}
            className="pointer-events-auto lg:hidden max-w-[1280px] mx-auto mt-2 rounded-3xl border border-white/15 bg-[var(--color-primary)]/95 backdrop-blur-md p-5 shadow-2xl"
          >
            <div className="flex flex-col">
              {data.navLinks.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-sm font-light tracking-wide text-[#FFFBEC] border-b border-white/10 last:border-none hover:text-[var(--color-accent)]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={data.ctaHref}
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#FFFBEC] px-6 py-3 text-xs font-semibold text-[var(--color-primary)] hover:bg-[var(--color-accent)] hover:text-white transition-colors"
              >
                <span>{data.ctaLabel}</span>
                <FiArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
