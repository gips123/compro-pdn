import { HelpCenterPageData, HelpArticle } from "./_models";
import { helpCenterData } from "@/fake-db/resources/help-center";

/**
 * Help Center Service
 */
class HelpCenterService {
  async getHelpCenterData(): Promise<HelpCenterPageData> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return helpCenterData;
  }

  async getArticle(slug: string): Promise<HelpArticle | undefined> {
    const data = await this.getHelpCenterData();
    const allArticles = [...data.popularArticles, ...data.recentlyUpdated];
    return allArticles.find((article) => article.slug === slug);
  }

  async searchArticles(query: string): Promise<HelpArticle[]> {
    const data = await this.getHelpCenterData();
    const allArticles = [...data.popularArticles, ...data.recentlyUpdated];
    return allArticles.filter((article) =>
      article.title.toLowerCase().includes(query.toLowerCase())
    );
  }
}

export const helpCenterService = new HelpCenterService();

