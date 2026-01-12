// Products Page Models

export interface Product {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  icon: string;
  features: string[];
  link: string;
  badge?: string;
}

export interface ProductFeature {
  icon: string;
  title: string;
  description: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  category: "bank" | "ewallet" | "retail" | "card" | "qris";
  icon: string;
  logo?: string | null;
  description?: string;
  active: boolean;
  processingTime?: string;
}

export interface ProductsPageData {
  products: Product[];
  features: ProductFeature[];
  paymentMethods: PaymentMethod[];
}

