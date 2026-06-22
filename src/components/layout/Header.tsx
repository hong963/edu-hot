'use client';

import Link from 'next/link';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { SearchBar } from '@/components/search/SearchBar';

export function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="mx-auto w-full max-w-7xl px-4 md:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link href="/" className="text-xl font-bold text-foreground shrink-0">
          EduHot <span className="text-primary">教育热榜</span>
        </Link>
        <div className="hidden md:block flex-1 max-w-md mx-8">
          <SearchBar />
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
