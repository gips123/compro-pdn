import { AboutPageData } from "./_models";
import { aboutData } from "@/fake-db/about/data";

/**
 * About Service
 * Handles all data fetching for About page
 * Currently uses fake-db, can be easily switched to real API
 */
class AboutService {
  /**
   * Get all about page data
   * @returns Promise with about page data
   */
  async getAboutData(): Promise<AboutPageData> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 100));
    
    // TODO: Replace with real API call
    // const response = await fetch('/api/about');
    // return response.json();
    
    return aboutData;
  }

  /**
   * Get company info only
   */
  async getCompanyInfo() {
    const data = await this.getAboutData();
    return data.companyInfo;
  }

  /**
   * Get team members
   */
  async getTeamMembers() {
    const data = await this.getAboutData();
    return data.team;
  }

  /**
   * Get company values
   */
  async getCompanyValues() {
    const data = await this.getAboutData();
    return data.values;
  }
}

// Export singleton instance
export const aboutService = new AboutService();

