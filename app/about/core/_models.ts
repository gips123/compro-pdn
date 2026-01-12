// About Page Models

export interface CompanyInfo {
  name: string;
  tagline: string;
  description: string;
  foundedYear: number;
}

export interface CompanyValue {
  icon: string;
  title: string;
  description: string;
  color: string;
}

export interface TeamMember {
  name: string;
  role: string;
  initial: string;
  bio?: string;
  avatar?: string;
}

export interface AboutPageData {
  hero: {
    title: string;
    titleHighlight: string;
    description: string;
  };
  companyInfo: CompanyInfo;
  story: {
    title: string;
    paragraphs: string[];
    foundedYear: number;
    foundedYearLabel: string;
  };
  values: {
    title: string;
    subtitle: string;
    items: CompanyValue[];
  };
  team: {
    title: string;
    subtitle: string;
    members: TeamMember[];
  };
  cta: {
    title: string;
    description: string;
    buttonText: string;
    buttonLink: string;
  };
}

