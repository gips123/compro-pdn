// Site configuration
export const SITE_CONFIG = {
  name: "PayDashNet",
  description: "Solusi payment gateway terpercaya untuk bisnis Indonesia",
  url: "https://paydashnet.com",
  email: "support@paydashnet.com",
  phone: "+62 21 1234 5678",
  address: "Jakarta, Indonesia",
} as const;

// Social media links
export const SOCIAL_LINKS = {
  twitter: "https://twitter.com/paydashnet",
  github: "https://github.com/paydashnet",
  linkedin: "https://linkedin.com/company/paydashnet",
} as const;

// API configuration
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "https://api.paydashnet.com",
  version: "v1",
  timeout: 30000,
} as const;


