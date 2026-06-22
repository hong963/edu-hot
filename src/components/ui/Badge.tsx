import { CATEGORIES } from '@/lib/constants';
import type { CategorySlug } from '@/lib/types';

export function Badge({ category }: { category: CategorySlug }) {
  const cat = CATEGORIES.find((c) => c.slug === category);
  if (!cat) return null;

  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground">
      {cat.emoji} {cat.name}
    </span>
  );
}
