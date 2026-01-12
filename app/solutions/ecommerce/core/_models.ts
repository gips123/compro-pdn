// E-commerce Solution Models

export interface EcommercePlatform {
  name: string;
  logo: string;
  status: "integrated" | "coming_soon";
  setupTime: string;
}

export interface EcommerceFeature {
  icon: string;
  title: string;
  description: string;
}

export interface EcommerceStats {
  avgConversion: string;
  checkoutSpeed: string;
  paymentMethods: number;
  activeMerchants: number;
}

export interface Integration {
  platform: string;
  type: "plugin" | "api" | "no-code";
  difficulty: "easy" | "medium" | "advanced";
  documentation: string;
}

export interface EcommercePageData {
  hero: {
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
  };
  features: EcommerceFeature[];
  featuresSection: {
    title: string;
    subtitle?: string;
  };
  platforms: EcommercePlatform[];
  platformsSection: {
    title: string;
    subtitle?: string;
  };
  stats: EcommerceStats;
  integrations: Integration[];
  benefits: string[];
  benefitsSection: {
    title: string;
  };
  cta: {
    title: string;
    description: string;
    buttonText: string;
    buttonLink: string;
  };
}

