import { useAppStore } from '../hooks/store';
import NewsCard from './NewsCard';

export default function FavoritesPage() {
  const allNews = useAppStore((s) => s.allNews);
  const favorites = allNews.filter((n) => n.isFavorite);

  if (favorites.length === 0) {
    return (
      <div className="text-center py-16">
        <svg className="mx-auto w-16 h-16 text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
        <h3 className="text-lg font-medium text-gray-500 dark:text-gray-400">No favorites yet</h3>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">
          Click the heart icon on any news item to save it here
        </p>
        <a
          href={import.meta.env.BASE_URL}
          className="inline-flex items-center gap-1.5 mt-4 px-4 py-2 text-sm text-blue-500 hover:text-blue-600 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Browse news
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        {favorites.length} saved {favorites.length === 1 ? 'article' : 'articles'}
      </p>
      {favorites.map((item) => (
        <NewsCard key={item.id} item={item} />
      ))}
    </div>
  );
}
