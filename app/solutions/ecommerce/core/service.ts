import { EcommercePageData } from "./_models";
import { ecommerceData } from "@/fake-db/solutions/ecommerce";

/**
 * E-commerce Solution Service
 */
class EcommerceService {
  async getEcommerceData(): Promise<EcommercePageData> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return ecommerceData;
  }

  async getPlatforms() {
    const data = await this.getEcommerceData();
    return data.platforms;
  }

  async getStats() {
    const data = await this.getEcommerceData();
    return data.stats;
  }
}

export const ecommerceService = new EcommerceService();

