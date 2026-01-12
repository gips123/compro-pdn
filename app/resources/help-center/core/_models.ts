// Help Center Models

export interface HelpCategory {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  articleCount: number;
}

export interface HelpArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  category: HelpCategory;
  views: number;
  helpful: number;
  lastUpdated: string;
  popular?: boolean;
}

export interface HelpCenterPageData {
  hero: {
    title: string;
    titleHighlight: string;
    description: string;
    searchPlaceholder: string;
  };
  categories: HelpCategory[];
  categoriesSection: {
    title: string;
  };
  popularArticles: HelpArticle[];
  recentlyUpdated: HelpArticle[];
}

