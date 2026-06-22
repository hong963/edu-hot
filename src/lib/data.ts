import contentData from '@/data/content.json';
import type { ContentItem, CategorySlug, TabKey, SortKey } from './types';

const allContent: ContentItem[] = contentData as ContentItem[];

export function getContentByTab(tab: TabKey): ContentItem[] {
  switch (tab) {
    case 'featured':
      return allContent.filter((item) => item.isFeatured);
    case 'daily': {
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      return allContent.filter((item) => new Date(item.publishDate) >= sevenDaysAgo);
    }
    case 'all':
    default:
      return [...allContent];
  }
}

export function filterByCategory(
  items: ContentItem[],
  slug: CategorySlug | 'all',
): ContentItem[] {
  if (slug === 'all') return items;
  return items.filter((item) => item.category === slug);
}

export function sortBy(items: ContentItem[], key: SortKey): ContentItem[] {
  const sorted = [...items];
  switch (key) {
    case 'heat':
      return sorted.sort((a, b) => b.heatScore - a.heatScore);
    case 'date':
      return sorted.sort(
        (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime(),
      );
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    default:
      return sorted;
  }
}

export function searchContent(query: string): ContentItem[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return allContent.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.tags.some((tag) => tag.toLowerCase().includes(q)),
  );
}

export function getContentById(id: string): ContentItem | undefined {
  return allContent.find((item) => item.id === id);
}

export function getRelatedContent(item: ContentItem, limit = 3): ContentItem[] {
  return allContent
    .filter((other) => other.id !== item.id && other.category === item.category)
    .sort((a, b) => b.heatScore - a.heatScore)
    .slice(0, limit);
}

export function getAllContent(): ContentItem[] {
  return allContent;
}
