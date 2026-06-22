export type CategorySlug =
  | 'programming'
  | 'ai'
  | 'data'
  | 'design'
  | 'business'
  | 'marketing'
  | 'languages'
  | 'science';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type TabKey = 'featured' | 'all' | 'daily';
export type SortKey = 'heat' | 'date' | 'rating';

export interface ContentItem {
  id: string;
  title: string;
  summary: string;
  category: CategorySlug;
  source: string;
  sourceUrl: string;
  imageUrl: string;
  heatScore: number;
  isFeatured: boolean;
  publishDate: string;
  tags: string[];
  difficulty: Difficulty;
  duration: string;
  rating: number;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  emoji: string;
  description: string;
}
