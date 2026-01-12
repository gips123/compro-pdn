// Developers Page Models

export interface DeveloperResource {
  icon: string;
  title: string;
  description: string;
  link: string;
  badge?: string;
}

export interface SDK {
  name: string;
  status: "Stable" | "Beta" | "Alpha";
  version?: string;
  downloadUrl?: string;
}

export interface QuickStartStep {
  order: number;
  title: string;
  description?: string;
}

export interface APIStatus {
  status: "operational" | "degraded" | "down";
  uptime: string;
  lastUpdated: string;
  incidents?: number;
}

export interface DevelopersPageData {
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
    codeExample: {
      label: string;
      language: string;
      code: string;
    };
  };
  resourcesSection: {
    title: string;
    subtitle: string;
    resources: DeveloperResource[];
    learnMoreText: string;
  };
  sdksSection: {
    title: string;
    description: string;
    sdks: SDK[];
    githubLink: {
      text: string;
      link: string;
    };
    quickStartTitle: string;
    quickStart: QuickStartStep[];
  };
  apiStatusSection: {
    title: string;
    statusText: string;
    uptimeLabel: string;
    lastUpdatedLabel: string;
    ctaText: string;
    ctaLink: string;
    apiStatus: APIStatus;
  };
  cta: {
    title: string;
    description: string;
    buttonText: string;
    buttonLink: string;
  };
}

