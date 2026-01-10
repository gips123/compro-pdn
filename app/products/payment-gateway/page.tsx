import { Metadata } from "next";
import PaymentGatewayContent from "./content";

export const metadata: Metadata = {
  title: "Payment Gateway - Terima Pembayaran Online dengan Mudah",
  description: "Solusi payment gateway lengkap untuk menerima pembayaran dari berbagai metode: kartu kredit, e-wallet, transfer bank, dan lainnya.",
};

export default function PaymentGatewayPage() {
  return <PaymentGatewayContent />;
}
