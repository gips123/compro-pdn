// Contact Page Models

export interface ContactInfo {
  address: {
    street: string;
    city: string;
    postal: string;
    country: string;
  };
  email: {
    sales: string;
    support: string;
  };
  phone: {
    sales: string;
    support: string;
  };
  social: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}

export interface OperatingHours {
  weekdays: string;
  saturday: string;
  sunday: string;
  emergency: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
}

export interface ContactPageData {
  hero: {
    title: string;
    titleHighlight: string;
    description: string;
  };
  contactInfo: ContactInfo;
  contactSection: {
    title: string;
    description: string;
    addressLabel: string;
    emailLabel: string;
    phoneLabel: string;
    socialLabel: string;
  };
  operatingHours: OperatingHours;
  operatingHoursSection: {
    title: string;
    weekdaysLabel: string;
    saturdayLabel: string;
    sundayLabel: string;
  };
  mapCoordinates?: {
    lat: number;
    lng: number;
  };
}

