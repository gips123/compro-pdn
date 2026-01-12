// Disbursement Constants

export const DISBURSEMENT_CONFIG = {
  MIN_AMOUNT: 10000, // IDR
  MAX_AMOUNT_PER_TRANSFER: 25000000, // IDR
  MAX_RECIPIENTS_PER_BATCH: 1000,
  SUPPORTED_BANKS: 140,
} as const;

export const DISBURSEMENT_TYPES = {
  INSTANT: "instant",
  SCHEDULED: "scheduled",
  RECURRING: "recurring",
} as const;

