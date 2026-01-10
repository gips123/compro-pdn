import { Metadata } from "next";
import CareersContent from "./content";

export const metadata: Metadata = {
  title: "Careers - Join Our Team",
  description: "Join PayDashNet and help shape the future of payments in Indonesia. Explore open positions and career opportunities.",
};

export default function CareersPage() {
  return <CareersContent />;
}
