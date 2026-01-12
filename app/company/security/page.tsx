import { Metadata } from "next";
import SecurityContent from "./content";

export const metadata: Metadata = {
  title: "Security & Compliance - Trust & Safety",
  description: "Learn about PDN's security measures, compliance certifications, and commitment to protecting your data.",
};

export default function SecurityPage() {
  return <SecurityContent />;
}
