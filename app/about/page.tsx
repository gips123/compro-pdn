import { Metadata } from "next";
import AboutContent from "./content";

export const metadata: Metadata = {
  title: "Tentang Kami - PayDashNet",
  description: "Kenali lebih dekat PayDashNet, payment gateway terpercaya untuk bisnis Indonesia",
};

export default function AboutPage() {
  return <AboutContent />;
}
