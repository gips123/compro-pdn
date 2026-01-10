import { LucideIcon } from "lucide-react";

// Navigation types
export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export interface NavDropdown {
  label: string;
  dropdownItems: NavLink[];
}

// Feature types
export interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

// Pricing types
export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  popular: boolean;
}

// Blog types
export interface BlogPost {
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
  slug?: string;
  image?: string;
}

// Job posting types
export interface JobPosting {
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  slug?: string;
}

// Contact form types
export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  message: string;
}


