import { Metadata } from "next";
import EnterpriseContent from "./content";

export const metadata: Metadata = {
  title: "Solusi Enterprise Business - Payment Gateway untuk Perusahaan Besar",
  description: "Solusi payment gateway enterprise dengan fitur lengkap, SLA guarantee, dan dedicated support untuk perusahaan besar.",
};

export default function EnterpriseSolutionPage() {
  return <EnterpriseContent />;
}

