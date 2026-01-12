// Payment Gateway Page Models

export interface PaymentGatewayFeature {
  icon: string;
  title: string;
  description: string;
}

export interface PaymentMethodDetail {
  id: string;
  name: string;
  category: string;
  icon: string;
  transactionFee: string;
  settlementTime: string;
  minimumAmount?: number;
}

export interface CheckoutExperience {
  type: "redirect" | "popup" | "hosted" | "api";
  name: string;
  description: string;
  bestFor: string[];
}

export interface PaymentGatewayStats {
  successRate: string;
  avgProcessingTime: string;
  supportedMethods: number;
  activeTransactions: number;
}

export interface PaymentGatewayPageData {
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
  features: PaymentGatewayFeature[];
  featuresSection: {
    title: string;
    subtitle: string;
  };
  paymentMethods: PaymentMethodDetail[];
  checkoutExperiences: CheckoutExperience[];
  stats: PaymentGatewayStats;
  benefits: string[];
  benefitsSection: {
    title: string;
    cta: {
      text: string;
      link: string;
    };
  };
  cta: {
    title: string;
    description: string;
    buttonText: string;
    buttonLink: string;
  };
}

