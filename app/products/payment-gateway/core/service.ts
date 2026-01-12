import { PaymentGatewayPageData } from "./_models";
import { paymentGatewayData } from "@/fake-db/products/payment-gateway";

/**
 * Payment Gateway Service
 */
class PaymentGatewayService {
  async getPaymentGatewayData(): Promise<PaymentGatewayPageData> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return paymentGatewayData;
  }

  async getStats() {
    const data = await this.getPaymentGatewayData();
    return data.stats;
  }
}

export const paymentGatewayService = new PaymentGatewayService();

