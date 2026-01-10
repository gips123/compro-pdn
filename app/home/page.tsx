import { Metadata } from "next";
import HomeContent from "./content";

export const metadata: Metadata = {
  title: "PayDashNet - Payment Gateway Dashboard Solution",
  description: "Solusi payment gateway terpercaya untuk bisnis Anda. Dashboard yang mudah digunakan, integrasi cepat, dan keamanan terjamin.",
};

export default function HomePage() {
  return <HomeContent />;
}
