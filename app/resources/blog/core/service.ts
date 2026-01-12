import { BlogPageData, BlogPost } from "./_models";
import { blogData } from "@/fake-db/resources/blog";

/**
 * Blog Service
 */
class BlogService {
  async getBlogData(): Promise<BlogPageData> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return blogData;
  }

  async getBlogPost(slug: string): Promise<BlogPost | undefined> {
    const data = await this.getBlogData();
    const allPosts = [data.featuredPost, ...data.recentPosts];
    return allPosts.find((post) => post.slug === slug);
  }

  async getPostsByCategory(categorySlug: string): Promise<BlogPost[]> {
    const data = await this.getBlogData();
    const allPosts = [data.featuredPost, ...data.recentPosts];
    return allPosts.filter((post) => post.category.slug === categorySlug);
  }
}

export const blogService = new BlogService();

