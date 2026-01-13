// Enterprise Business Solution Models

export interface EnterpriseFeature {
  icon: string;
  title: string;
  description: string;
}

export interface EnterpriseStats {
  avgUptime: string;
  maxVolume: string;
  paymentMethods: number;
  activeMerchants: number;
}

export interface EnterprisePageData {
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
  features: EnterpriseFeature[];
  featuresSection: {
    title: string;
    subtitle?: string;
  };
  stats: EnterpriseStats;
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

