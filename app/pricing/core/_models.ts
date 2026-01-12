// Pricing Page Models

export interface PricingFeature {
  name: string;
  included: boolean;
  description?: string;
}

export interface PricingPlan {
  name: string;
  tagline: string;
  price: number | "custom";
  currency: string;
  period: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
  buttonText?: string;
}

export interface PricingComparison {
  category: string;
  features: {
    name: string;
    starter: boolean | string;
    business: boolean | string;
    enterprise: boolean | string;
  }[];
}

export interface PricingFAQ {
  question: string;
  answer: string;
}

export interface PricingPageData {
  hero: {
    title: string;
    titleHighlight: string;
    description: string;
  };
  plans: PricingPlan[];
  comparison: PricingComparison[];
  faqs: PricingFAQ[];
  faqSection: {
    title: string;
    subtitle?: string;
  };
  cta: {
    title: string;
    description: string;
    buttonText: string;
    buttonLink: string;
  };
  additionalInfo?: {
    setupFee: number;
    withdrawalFee: string;
    notes: string[];
  };
}

