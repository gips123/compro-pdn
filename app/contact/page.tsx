import { Metadata } from "next";
import ContactContent from "./content";

export const metadata: Metadata = {
  title: "Hubungi Kami - PDN (Pos Digital Nusantara)",
  description: "Hubungi tim PDN untuk informasi lebih lanjut tentang layanan kami",
};

export default function ContactPage() {
  return <ContactContent />;
}
