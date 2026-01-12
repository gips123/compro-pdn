// Security Page Models

export interface SecurityFeature {
  icon: string;
  title: string;
  description: string;
}

export interface Certification {
  name: string;
  issuer: string;
  badge: string;
  description: string;
  validUntil?: string;
}

export interface SecurityPractice {
  category: string;
  practices: {
    title: string;
    description: string;
    implemented: boolean;
  }[];
}

export interface ComplianceInfo {
  standard: string;
  level?: string;
  certified: boolean;
  certificationDate?: string;
}

export interface SecurityPageData {
  hero: {
    badge: string;
    title: string;
    titleHighlight: string;
    description: string;
    cta: {
      text: string;
      link: string;
    };
    stats: {
      securityScore: string;
      uptime: string;
      responseTime: string;
    };
  };
  features: SecurityFeature[];
  certifications: Certification[];
  practices: SecurityPractice[];
  compliance: ComplianceInfo[];
}

