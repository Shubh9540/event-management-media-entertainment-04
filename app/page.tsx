import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import { EventManagementTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { AboutUs } from '@/components/sections/AboutUs';
import { Services } from '@/components/sections/Services';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Testimonials } from '@/components/sections/Testimonials';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  const data = rawData as EventManagementTemplateData;
  const sections = data.categories.EventManagement.sections;
  const order = data.pages.home.components;

  const sectionMap: Record<string, ReactNode> = {
    Hero: <Hero data={sections.Hero.variants.EventManagementHero3} />,
    AboutUs: <AboutUs data={sections.AboutUs.variants.EventManagementAboutUs3} />,
    Services: <Services data={sections.Services.variants.EventManagementServices3} />,
    WhyChooseUs: (
      <WhyChooseUs
        data={sections.WhyChooseUs.variants.EventManagementWhyChooseUs3}
      />
    ),
    Testimonials: (
      <Testimonials
        data={sections.Testimonials.variants.EventManagementTestimonials3}
      />
    ),
    Faq: <Faq data={sections.Faq.variants.EventManagementFaq3} />,
    Contact: <Contact data={sections.Contact.variants.EventManagementContact3} />,
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
