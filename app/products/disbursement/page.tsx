import { Metadata } from "next";
import DisbursementContent from "./content";

export const metadata: Metadata = {
  title: "Disbursement - Kirim Dana Massal dengan Mudah",
  description: "Solusi disbursement untuk kirim dana ke banyak rekening sekaligus. Cocok untuk payroll, komisi, refund, dan pembayaran massal lainnya.",
};

export default function DisbursementPage() {
  return <DisbursementContent />;
}
