// Careers Page Models

export interface CompanyValue {
  icon: string;
  title: string;
  description: string;
}

export interface Benefit {
  icon: string;
  title: string;
  description: string;
}

export interface JobPosting {
  id: string;
  title: string;
  department: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract" | "Internship";
  level: "Entry" | "Mid" | "Senior" | "Lead";
  description: string;
  responsibilities: string[];
  requirements: string[];
  postedAt: string;
  slug: string;
}

export interface CareersPageData {
  hero: {
    title: string;
    titleHighlight: string;
    description: string;
    cta: {
      text: string;
      link: string;
    };
    stats: {
      teamMembers: string;
      departments: string;
      officeLocations: string;
      employeeRating: string;
    };
  };
  values: CompanyValue[];
  benefits: Benefit[];
  openPositions: JobPosting[];
  stats: {
    employees: number;
    offices: number;
    countries: number;
    openPositions: number;
  };
}

