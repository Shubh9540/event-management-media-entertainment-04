'use client';

import Link from 'next/link';
import { FooterData } from '@/types/templates.types';

interface FooterProps {
  data: FooterData;
}

export function Footer({ data }: FooterProps) {
  return (
    <footer className="w-full bg-[var(--color-primary)] text-[#FFFBEC] border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 py-12 lg:py-16 flex flex-col items-center text-center">
        <Link href="/#hero" className="inline-block mb-6" aria-label={data.logoAlt}>
          <img
            src={data.logo}
            alt={data.logoAlt}
            className="h-12 lg:h-14 w-auto object-contain"
          />
        </Link>

        <p className="text-sm font-light text-[#FFFBEC]/75 max-w-md mb-8">
          {data.description}
        </p>

        <div className="font-display-title text-lg sm:text-xl font-normal space-y-1.5 mb-8">
          <p>
            <a href={data.phoneHref} className="hover:text-[var(--color-accent)] transition-colors">
              {data.phone}
            </a>
          </p>
          <p>
            <a href={data.emailHref} className="hover:text-[var(--color-accent)] transition-colors">
              {data.email}
            </a>
          </p>
          <p className="text-[#FFFBEC]/80">{data.address}</p>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6 mb-8 text-xs font-light uppercase tracking-[0.18em]">
          {[...data.quickLinks, ...data.usefulLinks].map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className="text-[#FFFBEC]/80 underline underline-offset-4 decoration-white/25 hover:text-[var(--color-accent)] hover:decoration-[var(--color-accent)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="text-xs font-light text-[#FFFBEC]/55 pt-6 border-t border-white/10 w-full max-w-2xl">
          {data.copyright} {data.poweredByLabel}{' '}
          <a
            href={data.poweredByHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#FFFBEC]/80 underline underline-offset-4 decoration-white/25 hover:text-[var(--color-accent)] hover:decoration-[var(--color-accent)] transition-colors"
          >
            {data.poweredByName}
          </a>
        </p>
      </div>
    </footer>
  );
}
