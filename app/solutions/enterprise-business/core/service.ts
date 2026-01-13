import { EnterprisePageData } from "./_models";
import { enterpriseData } from "@/fake-db/solutions/enterprise-business";

/**
 * Enterprise Business Solution Service
 */
class EnterpriseService {
  async getEnterpriseData(): Promise<EnterprisePageData> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return enterpriseData;
  }

  async getStats() {
    const data = await this.getEnterpriseData();
    return data.stats;
  }
}

export const enterpriseService = new EnterpriseService();

