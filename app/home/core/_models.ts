// Home Page Models

export interface HeroData {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  ctaPrimary: {
    text: string;
    link: string;
  };
  ctaSecondary: {
    text: string;
    link: string;
  };
  features: {
    text: string;
    icon: string;
  }[];
  paymentCard: {
    title: string;
    subtitle: string;
    status: string;
    statusText: string;
    methodsLabel: string;
    paymentMethods: {
      name: string;
      logo: string;
    }[];
  };
  paymentFeatures: {
    icon: string;
    title: string;
    description: string;
    color: string;
  }[];
  floatingBadge: {
    text: string;
  };
}

export interface Stat {
  label: string;
  value: string;
  icon: string;
  description?: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
  link?: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar?: string;
}

export interface Partner {
  name: string;
  logo: string;
  category: "bank" | "ewallet" | "retail" | "enterprise";
}

export interface FeaturesSection {
  title: string;
  titleHighlight: string;
  subtitle: string;
  features: Feature[];
}

export interface AboutSection {
  title: string;
  titleHighlight: string;
  description: string;
  benefits: string[];
  cta: {
    text: string;
    link: string;
  };
  stats: {
    mainValue: string;
    mainLabel: string;
    secondaryStats: {
      value: string;
      label: string;
    }[];
  };
}

export interface CTASection {
  title: string;
  description: string;
  ctaPrimary: {
    text: string;
    link: string;
  };
  ctaSecondary: {
    text: string;
    link: string;
  };
  disclaimer: string;
}

export interface HomePageData {
  hero: HeroData;
  stats: Stat[];
  features: Feature[];
  featuresSection: FeaturesSection;
  aboutSection: AboutSection;
  ctaSection: CTASection;
  testimonials?: Testimonial[];
  partners?: Partner[];
}

