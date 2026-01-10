import { Metadata } from "next";
import PricingContent from "./content";

export const metadata: Metadata = {
  title: "Harga & Paket - PayDashNet",
  description: "Pilih paket yang sesuai dengan kebutuhan bisnis Anda",
};

export default function PricingPage() {
  return <PricingContent />;
}
