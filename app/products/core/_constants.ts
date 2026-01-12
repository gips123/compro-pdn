// Products Page Constants

export const PRODUCTS_CONFIG = {
  PRODUCT_IDS: {
    PAYMENT_GATEWAY: "payment-gateway",
    DISBURSEMENT: "disbursement",
  },
  PAYMENT_CATEGORIES: {
    BANK: "bank",
    EWALLET: "ewallet",
    RETAIL: "retail",
    CARD: "card",
    QRIS: "qris",
  },
} as const;

export const INTEGRATION_TYPES = {
  API: "api",
  PLUGIN: "plugin",
  SDK: "sdk",
  HOSTED: "hosted",
} as const;

