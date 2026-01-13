import { Metadata } from "next";
import SmallBusinessContent from "./content";

export const metadata: Metadata = {
  title: "Solusi Small Business - Payment Gateway untuk Bisnis Kecil",
  description: "Solusi payment gateway khusus untuk bisnis kecil dan menengah. Setup cepat, biaya terjangkau, dan mudah digunakan.",
};

export default function SmallBusinessSolutionPage() {
  return <SmallBusinessContent />;
}

