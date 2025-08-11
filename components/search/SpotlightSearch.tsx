'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, FileText, Hash, ArrowRight, Command } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useSearchStore } from '@/stores/useStore';
import { searchContent, SearchableContent } from '@/lib/search';

export function SpotlightSearch() {
  const router = useRouter();
  const { isSearchOpen, searchQuery, setSearchOpen, setSearchQuery } = useSearchStore();
  const [results, setResults] = useState<SearchableContent[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [setSearchOpen]);

  useEffect(() => {
    if (searchQuery.trim()) {
      const searchResults = searchContent(searchQuery);
      setResults(searchResults);
      setSelectedIndex(0);
    } else {
      setResults([]);
    }
  }, [searchQuery]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleSelect = (item: SearchableContent) => {
    router.push(item.url);
    setSearchOpen(false);
    setSearchQuery('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => Math.min(prev + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      handleSelect(results[selectedIndex]);
    } else if (e.key === 'Escape') {
      setSearchOpen(false);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Products':
        return <Hash className="h-4 w-4" />;
      case 'Guides':
        return <FileText className="h-4 w-4" />;
      case 'Tutorials':
        return <FileText className="h-4 w-4" />;
      case 'Best Practices':
        return <FileText className="h-4 w-4" />;
      case 'Community':
        return <FileText className="h-4 w-4" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <Dialog open={isSearchOpen} onOpenChange={setSearchOpen}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden">
        <div className="flex items-center border-b border-gray-200 dark:border-gray-800 px-4">
          <Search className="h-5 w-5 text-gray-400 mr-3" />
          <input
            type="text"
            placeholder="Search documentation..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 py-4 text-sm bg-transparent border-0 outline-none placeholder-gray-400 dark:placeholder-gray-600"
            autoFocus
          />
          <div className="flex items-center space-x-1 text-xs text-gray-400">
            <Command className="h-3 w-3" />
            <span>K</span>
          </div>
        </div>

        {searchQuery.trim() && (
          <div className="max-h-96 overflow-y-auto">
            {results.length > 0 ? (
              <div className="py-2">
                {results.map((item, index) => (
                  <Button
                    key={item.id}
                    variant="ghost"
                    className={`w-full justify-start px-4 py-3 h-auto text-left ${
                      index === selectedIndex
                        ? 'bg-gray-100 dark:bg-gray-800'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-900'
                    }`}
                    onClick={() => handleSelect(item)}
                  >
                    <div className="flex items-start space-x-3 w-full">
                      <div className="flex items-center space-x-2 text-gray-400 mt-0.5">
                        {getCategoryIcon(item.category)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {item.title}
                          </h4>
                          <ArrowRight className="h-4 w-4 text-gray-400 flex-shrink-0" />
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mt-1">
                          {item.description}
                        </p>
                        <div className="flex items-center mt-2 space-x-2">
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                            {item.category}
                          </span>
                          {item.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="text-xs text-gray-400 dark:text-gray-600"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Button>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center">
                <Search className="h-12 w-12 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  No results found for "{searchQuery}"
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-600 mt-1">
                  Try searching with different keywords
                </p>
              </div>
            )}
          </div>
        )}

        {!searchQuery.trim() && (
          <div className="py-8 text-center">
            <Search className="h-12 w-12 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Search documentation, guides, and tutorials
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-600 mt-1">
              Use ⌘K to quickly access search
            </p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}