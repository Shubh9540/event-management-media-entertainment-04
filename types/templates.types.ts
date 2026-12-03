export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface FooterData {
  logo: string;
  logoAlt: string;
  description: string;
  quickLinksTitle: string;
  quickLinks: NavLinkItem[];
  usefulLinksTitle: string;
  usefulLinks: NavLinkItem[];
  contactTitle: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  address: string;
  socialLabel: string;
  copyright: string;
  poweredByLabel: string;
  poweredByName: string;
  poweredByHref: string;
}

export interface EventManagementHeaderData {
  logo: string;
  logoAlt: string;
  navLinks: NavLinkItem[];
  ctaLabel: string;
  ctaHref: string;
  mobileMenuLabel: string;
  closeMenuLabel: string;
}

export interface HeroSlideItem {
  id: string;
  image: string;
  alt: string;
  tag: string;
  captionTitle: string;
  captionMeta: string;
}

export interface HeroStatItem {
  id: string;
  value: string;
  label: string;
}

export interface EventManagementHeroData {
  badge: string;
  titleLine1: string;
  titleHighlight: string;
  titleLine2: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  stats: HeroStatItem[];
  slides: HeroSlideItem[];
  prevSlideLabel: string;
  nextSlideLabel: string;
}

export interface AboutPillarItem {
  id: string;
  title: string;
  description: string;
}

export interface EventManagementAboutUsData {
  eyebrow: string;
  title: string;
  description: string;
  secondaryDescription: string;
  image: string;
  imageAlt: string;
  badgeValue: string;
  badgeLabel: string;
  pillars: AboutPillarItem[];
  ctaLabel: string;
  ctaHref: string;
}

export interface ServiceOfferingItem {
  id: string;
  category: string;
  title: string;
  description: string;
  capacity: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface EventManagementServicesData {
  eyebrow: string;
  title: string;
  description: string;
  prevLabel: string;
  nextLabel: string;
  items: ServiceOfferingItem[];
}

export interface WhyChooseUsFeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: 'sparkles' | 'sliders' | 'shield' | 'clock';
}

export interface EventManagementWhyChooseUsData {
  eyebrow: string;
  title: string;
  description: string;
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  highlightValue: string;
  highlightLabel: string;
  features: WhyChooseUsFeatureItem[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  eventType: string;
  avatar: string;
  avatarAlt: string;
  rating: number;
}

export interface EventManagementTestimonialsData {
  eyebrow: string;
  title: string;
  description: string;
  prevLabel: string;
  nextLabel: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface EventManagementFaqData {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  badgeTitle: string;
  badgeSubtitle: string;
  items: FaqItem[];
}

export interface ContactInfoItem {
  id: string;
  label: string;
  value: string;
  href: string;
  iconName: 'phone' | 'mail' | 'mapPin';
}

export interface EventManagementContactData {
  eyebrow: string;
  title: string;
  description: string;
  infoItems: ContactInfoItem[];
  hoursLabel: string;
  hoursValue: string;
  formTitle: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  eventTypeLabel: string;
  eventTypeOptions: string[];
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  successTitle: string;
  successMessage: string;
  resetLabel: string;
}

export interface ThemeConfig {
  fontFamily: string;
  displayFontFamily: string;
}

export interface PageComponentRef {
  key: string;
  component: string;
}

export interface EventManagementTemplateData {
  common: {
    theme: ThemeConfig;
    Footer: FooterData;
  };
  categories: {
    EventManagement: {
      sections: {
        Header: {
          variants: {
            EventManagementHeader3: EventManagementHeaderData;
          };
        };
        Hero: {
          variants: {
            EventManagementHero3: EventManagementHeroData;
          };
        };
        AboutUs: {
          variants: {
            EventManagementAboutUs3: EventManagementAboutUsData;
          };
        };
        Services: {
          variants: {
            EventManagementServices3: EventManagementServicesData;
          };
        };
        WhyChooseUs: {
          variants: {
            EventManagementWhyChooseUs3: EventManagementWhyChooseUsData;
          };
        };
        Testimonials: {
          variants: {
            EventManagementTestimonials3: EventManagementTestimonialsData;
          };
        };
        Faq: {
          variants: {
            EventManagementFaq3: EventManagementFaqData;
          };
        };
        Contact: {
          variants: {
            EventManagementContact3: EventManagementContactData;
          };
        };
      };
    };
  };
  pages: {
    home: {
      components: PageComponentRef[];
    };
  };
}
