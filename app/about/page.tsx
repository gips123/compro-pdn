import { Metadata } from "next";
import AboutContent from "./content";

export const metadata: Metadata = {
  title: "Tentang Kami - PDN (Pos Digital Nusantara)",
  description: "Kenali lebih dekat PDN (Pos Digital Nusantara), payment gateway terpercaya untuk bisnis Indonesia",
};

export default function AboutPage() {
  return <AboutContent />;
}
