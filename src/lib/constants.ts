import type { Category, TabKey, SortKey } from './types';

export const CATEGORIES: Category[] = [
  { slug: 'programming', name: '编程开发', emoji: '💻', description: '从入门到精通的编程课程与教程' },
  { slug: 'ai', name: '人工智能', emoji: '🤖', description: 'AI、机器学习与深度学习前沿' },
  { slug: 'data', name: '数据科学', emoji: '📊', description: '数据分析、可视化与统计建模' },
  { slug: 'design', name: '设计创意', emoji: '🎨', description: 'UI/UX、平面设计与创意工具' },
  { slug: 'business', name: '商业管理', emoji: '📈', description: '创业、管理与商业思维' },
  { slug: 'marketing', name: '市场营销', emoji: '📣', description: '数字营销、增长黑客与品牌策略' },
  { slug: 'languages', name: '语言学习', emoji: '🌍', description: '英语、日语等多语种学习资源' },
  { slug: 'science', name: '自然科学', emoji: '🔬', description: '物理、化学、生物等基础科学' },
];

export const TABS: { key: TabKey; label: string }[] = [
  { key: 'featured', label: '精选' },
  { key: 'all', label: '全部' },
  { key: 'daily', label: '每日' },
];

export const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'heat', label: '最热' },
  { key: 'date', label: '最新' },
  { key: 'rating', label: '评分' },
];
