// Developers Page Constants

export const DEVELOPERS_CONFIG = {
  API_VERSION: "v2.0",
  ENVIRONMENTS: {
    SANDBOX: "sandbox",
    PRODUCTION: "production",
  },
  SUPPORTED_LANGUAGES: [
    "PHP",
    "Node.js",
    "Python",
    "Ruby",
    "Java",
    "Go",
  ],
} as const;

export const RESOURCE_TYPES = {
  API_DOCS: "api-docs",
  SDK: "sdk",
  INTEGRATION_GUIDE: "integration-guide",
  API_TESTING: "api-testing",
} as const;

