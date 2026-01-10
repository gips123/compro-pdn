import { Metadata } from "next";
import EcommerceContent from "./content";

export const metadata: Metadata = {
  title: "Solusi E-Commerce - Payment Gateway untuk Toko Online",
  description: "Solusi payment gateway khusus untuk e-commerce. Tingkatkan conversion rate dengan checkout yang smooth dan payment method lengkap.",
};

export default function EcommerceSolutionPage() {
  return <EcommerceContent />;
}
