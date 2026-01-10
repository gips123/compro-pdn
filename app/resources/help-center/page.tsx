import { Metadata } from "next";
import HelpCenterContent from "./content";

export const metadata: Metadata = {
  title: "Help Center - FAQs & Support",
  description: "Find answers to common questions, browse guides, and get help with PayDashNet.",
};

export default function HelpCenterPage() {
  return <HelpCenterContent />;
}
