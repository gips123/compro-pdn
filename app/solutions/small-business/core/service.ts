import { SmallBusinessPageData } from "./_models";
import { smallBusinessData } from "@/fake-db/solutions/small-business";

/**
 * Small Business Solution Service
 */
class SmallBusinessService {
  async getSmallBusinessData(): Promise<SmallBusinessPageData> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return smallBusinessData;
  }

  async getStats() {
    const data = await this.getSmallBusinessData();
    return data.stats;
  }
}

export const smallBusinessService = new SmallBusinessService();

