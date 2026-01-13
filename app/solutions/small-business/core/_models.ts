// Small Business Solution Models

export interface SmallBusinessFeature {
  icon: string;
  title: string;
  description: string;
}

export interface SmallBusinessStats {
  avgSetupTime: string;
  monthlyFee: string;
  paymentMethods: number;
  activeMerchants: number;
}

export interface SmallBusinessPageData {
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
  features: SmallBusinessFeature[];
  featuresSection: {
    title: string;
    subtitle?: string;
  };
  stats: SmallBusinessStats;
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

