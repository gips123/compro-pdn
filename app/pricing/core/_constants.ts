// Pricing Page Constants

export const PRICING_CONFIG = {
  PLANS: {
    STARTER: "starter",
    BUSINESS: "business",
    ENTERPRISE: "enterprise",
  },
  CURRENCY: "IDR",
  BILLING_PERIOD: {
    MONTHLY: "bulan",
    YEARLY: "tahun",
  },
} as const;

export const PRICING_FEATURES = {
  PAYMENT_METHODS: "payment_methods",
  TRANSACTION_FEE: "transaction_fee",
  SETTLEMENT: "settlement",
  DASHBOARD: "dashboard",
  API_ACCESS: "api_access",
  SUPPORT: "support",
} as const;

