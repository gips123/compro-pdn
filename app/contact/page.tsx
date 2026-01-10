import { Metadata } from "next";
import ContactContent from "./content";

export const metadata: Metadata = {
  title: "Hubungi Kami - PayDashNet",
  description: "Hubungi tim PayDashNet untuk informasi lebih lanjut tentang layanan kami",
};

export default function ContactPage() {
  return <ContactContent />;
}
