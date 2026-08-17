import { useEffect, useCallback } from 'react';
import { useAppStore } from '../hooks/store';
import { fetchFeed } from '../utils/rssParser';
import NewsCard from './NewsCard';

function LoadingSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700/50 p-4 animate-pulse">
          <div className="flex gap-3">
            <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-lg" />
            <div className="flex-1 space-y-2">
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-20" />
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-full" />
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-2/3" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function NewsList() {
  const feeds = useAppStore((s) => s.feeds);
  const quantity = useAppStore((s) => s.quantityPerFeed);
  const favorites = useAppStore((s) => s.favorites);
  const allNews = useAppStore((s) => s.allNews);
  const loading = useAppStore((s) => s.loading);
  const errors = useAppStore((s) => s.errors);
  const setAllNews = useAppStore((s) => s.setAllNews);
  const setLoading = useAppStore((s) => s.setLoading);
  const setError = useAppStore((s) => s.setError);
  const setCategories = useAppStore((s) => s.setCategories);
  const getFilteredNews = useAppStore((s) => s.getFilteredNews);

  const activeFeeds = feeds.filter((f) => f.enabled);

  const fetchAllFeeds = useCallback(async () => {
    const results = await Promise.allSettled(
      activeFeeds.map(async (feed) => {
        setLoading(feed.id, true);
        setError(feed.id, '');
        try {
          const items = await fetchFeed(feed.url, feed.id, feed.name, quantity);
          setLoading(feed.id, false);
          return items;
        } catch (err) {
          setLoading(feed.id, false);
          setError(feed.id, err instanceof Error ? err.message : 'Failed to load');
          return [];
        }
      })
    );

    const allItems = results
      .filter((r): r is PromiseFulfilledResult<Awaited<ReturnType<typeof fetchFeed>>> => r.status === 'fulfilled')
      .flatMap((r) => r.value);

    const merged = allItems.map((item) => ({
      ...item,
      isFavorite: favorites.includes(item.id),
    }));

    setAllNews(merged);

    const allTags = new Set<string>();
    merged.forEach((item) => item.tags.forEach((t) => allTags.add(t)));
    setCategories(Array.from(allTags).sort().slice(0, 20));
  }, [activeFeeds, quantity, favorites, setLoading, setError, setAllNews, setCategories]);

  useEffect(() => {
    if (activeFeeds.length > 0) {
      fetchAllFeeds();
    }

    const handleRefresh = () => {
      if (activeFeeds.length > 0) {
        fetchAllFeeds();
      }
    };

    window.addEventListener('rss-refresh', handleRefresh);
    return () => window.removeEventListener('rss-refresh', handleRefresh);
  }, [activeFeeds.length, quantity]);

  const filteredNews = getFilteredNews();
  const anyLoading = Object.values(loading).some(Boolean);

  if (activeFeeds.length === 0) {
    return (
      <div className="text-center py-16">
        <svg className="mx-auto w-16 h-16 text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
        </svg>
        <h3 className="text-lg font-medium text-gray-500 dark:text-gray-400">No news sources enabled</h3>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Enable or add sources in the sidebar</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {anyLoading && allNews.length === 0 && <LoadingSkeleton />}

      {Object.entries(errors).map(([sourceId, error]) =>
        error ? (
          <div key={sourceId} className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-sm text-red-600 dark:text-red-400">
            Error loading {feeds.find((f) => f.id === sourceId)?.name || sourceId}: {error}
          </div>
        ) : null
      )}

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Showing {filteredNews.length} of {allNews.length} news
        </p>
        {anyLoading && (
          <div className="flex items-center gap-1.5 text-xs text-blue-500">
            <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Loading feeds...
          </div>
        )}
      </div>

      <div className="space-y-3">
        {filteredNews.map((item) => (
          <NewsCard key={item.id} item={item} />
        ))}
      </div>

      {filteredNews.length === 0 && allNews.length > 0 && (
        <div className="text-center py-12">
          <svg className="mx-auto w-12 h-12 text-gray-300 dark:text-gray-600 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <h3 className="text-lg font-medium text-gray-500 dark:text-gray-400">No matching news</h3>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
