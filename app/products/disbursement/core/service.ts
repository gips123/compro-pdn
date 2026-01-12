import { DisbursementPageData } from "./_models";
import { disbursementData } from "@/fake-db/products/disbursement";

/**
 * Disbursement Service
 */
class DisbursementService {
  async getDisbursementData(): Promise<DisbursementPageData> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return disbursementData;
  }

  async getStats() {
    const data = await this.getDisbursementData();
    return data.stats;
  }

  async getSupportedBanks() {
    const data = await this.getDisbursementData();
    return data.supportedBanks;
  }
}

export const disbursementService = new DisbursementService();

