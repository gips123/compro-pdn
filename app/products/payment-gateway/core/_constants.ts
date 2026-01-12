// Payment Gateway Constants

export const PAYMENT_GATEWAY_CONFIG = {
  MIN_TRANSACTION: 10000, // IDR
  MAX_TRANSACTION: 50000000, // IDR per transaction
  SUPPORTED_CURRENCIES: ["IDR"],
  CHECKOUT_TYPES: {
    REDIRECT: "redirect",
    POPUP: "popup",
    HOSTED: "hosted",
    API: "api",
  },
} as const;

