import { Metadata } from "next";
import HomeContent from "./content";

export const metadata: Metadata = {
  title: "PDN - Pos Digital Nusantara | Payment Gateway Solution",
  description: "Solusi payment gateway terpercaya dari Pos Digital Nusantara untuk bisnis Indonesia. Dashboard yang mudah digunakan, integrasi cepat, dan keamanan terjamin.",
};

export default function HomePage() {
  return <HomeContent />;
}
