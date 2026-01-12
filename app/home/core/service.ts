import { HomePageData } from "./_models";
import { homeData } from "@/fake-db/home/data";

/**
 * Home Service
 * Handles home page data and statistics
 */
class HomeService {
  /**
   * Get all home page data
   */
  async getHomeData(): Promise<HomePageData> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return homeData;
  }

  /**
   * Get hero section data
   */
  async getHeroData() {
    const data = await this.getHomeData();
    return data.hero;
  }

  /**
   * Get statistics
   */
  async getStats() {
    const data = await this.getHomeData();
    return data.stats;
  }

  /**
   * Get features
   */
  async getFeatures() {
    const data = await this.getHomeData();
    return data.features;
  }

  /**
   * Get real-time statistics (simulated)
   */
  async getLiveStats(): Promise<{
    activeTransactions: number;
    processingValue: number;
    uptime: number;
  }> {
    await new Promise((resolve) => setTimeout(resolve, 50));

    // TODO: Replace with real-time API
    return {
      activeTransactions: Math.floor(Math.random() * 1000) + 500,
      processingValue: Math.floor(Math.random() * 10000000) + 5000000,
      uptime: 99.99,
    };
  }
}

export const homeService = new HomeService();

