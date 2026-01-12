// Contact Page Constants

export const CONTACT_CONFIG = {
  FORM_FIELDS: {
    NAME: "name",
    EMAIL: "email",
    PHONE: "phone",
    COMPANY: "company",
    MESSAGE: "message",
  },
  VALIDATION: {
    NAME_MIN_LENGTH: 2,
    MESSAGE_MIN_LENGTH: 10,
  },
} as const;

export const CONTACT_CHANNELS = {
  EMAIL: "email",
  PHONE: "phone",
  SOCIAL: "social",
  OFFICE: "office",
} as const;

