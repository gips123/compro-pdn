// Blog Page Models

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  author: {
    name: string;
    avatar?: string;
    role?: string;
  };
  category: BlogCategory;
  tags: string[];
  publishedAt: string;
  readTime: string;
  image?: string;
  featured?: boolean;
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  count: number;
}

export interface BlogPageData {
  hero: {
    title: string;
    titleHighlight: string;
    description: string;
  };
  featuredPost: BlogPost;
  recentPosts: BlogPost[];
  categories: BlogCategory[];
  popularTags: string[];
}

