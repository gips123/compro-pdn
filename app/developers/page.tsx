import { Metadata } from "next";
import DevelopersContent from "./content";

export const metadata: Metadata = {
  title: "Developers - API Documentation & Integration Guide",
  description: "Dokumentasi lengkap API, SDK, dan integration guide untuk developer. Integrasi payment gateway dalam hitungan menit.",
};

export default function DevelopersPage() {
  return <DevelopersContent />;
}
