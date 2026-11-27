'use client';

import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import { EventManagementContactData } from '@/types/templates.types';

interface ContactProps {
  data: EventManagementContactData;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Contact({ data }: ContactProps) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [eventType, setEventType] = useState(data.eventTypeOptions[0] ?? '');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setEventType(data.eventTypeOptions[0] ?? '');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="w-full py-8 lg:py-14 bg-[var(--color-bg-main)] text-[var(--color-heading)]"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE }}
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-5 rounded-xl bg-[var(--color-bg-soft)] border border-[var(--color-border)] p-6 sm:p-8"
          >
            <div className="divide-y divide-[var(--color-border)]">
              {data.infoItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="py-4 first:pt-0 flex items-baseline justify-between gap-4 group"
                >
                  <span className="text-[11px] font-light uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                    {item.label}
                  </span>
                  <span className="font-display-title text-lg font-medium text-[var(--color-heading)] group-hover:text-[var(--color-accent)] transition-colors text-right">
                    {item.value}
                  </span>
                </a>
              ))}
              <div className="py-4 last:pb-0 flex items-baseline justify-between gap-4">
                <span className="text-[11px] font-light uppercase tracking-[0.18em] text-[var(--color-text-muted)]">
                  {data.hoursLabel}
                </span>
                <span className="text-sm font-light text-[var(--color-heading)] text-right">
                  {data.hoursValue}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
            className="lg:col-span-7 rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] p-6 sm:p-10"
          >
            {submitted ? (
              <div className="py-10 text-center flex flex-col items-center gap-4">
                <span className="w-12 h-12 rounded-full bg-[var(--color-primary)] text-[#FFFBEC] flex items-center justify-center">
                  <FiCheck className="w-5 h-5" />
                </span>
                <h3 className="font-display-title text-3xl font-normal text-[var(--color-heading)]">
                  {data.successTitle}
                </h3>
                <p className="text-sm sm:text-base font-light text-[var(--color-text)] max-w-md">
                  {data.successMessage}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-2 rounded-full bg-[var(--color-primary)] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[var(--color-accent)]"
                >
                  {data.resetLabel}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-display-title text-2xl sm:text-3xl font-normal text-[var(--color-heading)]">
                  {data.formTitle}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-text-muted)] mb-2"
                    >
                      {data.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={data.namePlaceholder}
                      className="w-full border-b border-[var(--color-border)] bg-transparent py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)]/60 focus:border-[var(--color-primary)] focus:outline-none rounded-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-text-muted)] mb-2"
                    >
                      {data.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={data.emailPlaceholder}
                      className="w-full border-b border-[var(--color-border)] bg-transparent py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)]/60 focus:border-[var(--color-primary)] focus:outline-none rounded-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-event-type"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-text-muted)] mb-2"
                  >
                    {data.eventTypeLabel}
                  </label>
                  <select
                    id="contact-event-type"
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value)}
                    className="w-full border-b border-[var(--color-border)] bg-transparent py-2.5 text-sm text-[var(--color-heading)] focus:border-[var(--color-primary)] focus:outline-none rounded-none"
                  >
                    {data.eventTypeOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-text-muted)] mb-2"
                  >
                    {data.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={data.messagePlaceholder}
                    className="w-full border-b border-[var(--color-border)] bg-transparent py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)]/60 focus:border-[var(--color-primary)] focus:outline-none resize-none rounded-none"
                  />
                </div>

                <button
                  type="submit"
                  className="rounded-full bg-[var(--color-primary)] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-[var(--color-accent)]"
                >
                  {data.submitLabel}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
