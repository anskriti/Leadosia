export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  author?: {
    name?: string;
    role?: string;
    avatar?: string;
  };
  featuredImage: string;
  readTime: string;
  status: 'published' | 'draft' | 'scheduled';
  publishDate: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
    focusKeyword: string;
  };
}

export interface CaseStudy {
  id: string;
  slug: string;
  clientName: string;
  industry: string;
  services: string[];
  heroImage: string;
  snapshot: string;
  challenge: string;
  strategy: string;
  execution: string;
  metrics: {
    label: string;
    value: string;
    change: string;
  }[];
  testimonial: {
    quote: string;
    author: string;
    position: string;
    avatar: string;
  };
}
