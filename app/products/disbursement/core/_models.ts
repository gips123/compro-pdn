// Disbursement Page Models

export interface DisbursementFeature {
  icon: string;
  title: string;
  description: string;
}

export interface DisbursementUseCase {
  icon: string;
  title: string;
  description: string;
  examples: string[];
}

export interface DisbursementStats {
  maxRecipients: string;
  processingTime: string;
  supportedBanks: number;
  successRate: string;
}

export interface BankSupport {
  bankName: string;
  bankCode: string;
  active: boolean;
  processingTime: string;
}

export interface DisbursementPageData {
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
  features: DisbursementFeature[];
  featuresSection: {
    title: string;
    subtitle: string;
  };
  useCases: DisbursementUseCase[];
  useCasesSection: {
    title: string;
    subtitle: string;
  };
  stats: DisbursementStats;
  supportedBanks: BankSupport[];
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

