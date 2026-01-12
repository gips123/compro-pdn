import { PricingPageData, PricingPlan } from "./_models";
import { pricingData } from "@/fake-db/pricing/data";

/**
 * Pricing Service
 * Handles pricing plans and comparison data
 */
class PricingService {
  /**
   * Get all pricing data
   */
  async getPricingData(): Promise<PricingPageData> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return pricingData;
  }

  /**
   * Get specific plan details
   */
  async getPlanDetails(planName: string): Promise<PricingPlan | undefined> {
    const data = await this.getPricingData();
    return data.plans.find(
      (plan) => plan.name.toLowerCase() === planName.toLowerCase()
    );
  }

  /**
   * Get all plans
   */
  async getPlans(): Promise<PricingPlan[]> {
    const data = await this.getPricingData();
    return data.plans;
  }

  /**
   * Get FAQs
   */
  async getFAQs() {
    const data = await this.getPricingData();
    return data.faqs;
  }

  /**
   * Calculate custom quote (for enterprise)
   * @param requirements - Customer requirements
   */
  async requestCustomQuote(requirements: {
    monthlyVolume: number;
    businessType: string;
    features: string[];
  }): Promise<{ success: boolean; message: string }> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // TODO: Replace with real API call
    console.log("Custom quote requested:", requirements);

    return {
      success: true,
      message: "Tim sales kami akan menghubungi Anda dalam 1x24 jam",
    };
  }
}

export const pricingService = new PricingService();

