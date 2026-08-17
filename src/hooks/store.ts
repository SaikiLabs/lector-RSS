import { create } from 'zustand';
import type { FeedSource, NewsItem } from '../types';
import {
  loadFeeds, saveFeeds,
  loadQuantity, saveQuantity,
  loadFavorites, saveFavorites,
  loadTheme, saveTheme,
} from '../utils/storage';

interface AppStore {
  feeds: FeedSource[];
  quantityPerFeed: number;
  favorites: string[];
  searchQuery: string;
  activeCategory: string | null;
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
  expandedItemId: string | null;
  allNews: NewsItem[];
  loading: Record<string, boolean>;
  errors: Record<string, string>;
  categories: string[];

  setFeeds: (feeds: FeedSource[]) => void;
  addFeed: (feed: FeedSource) => void;
  removeFeed: (id: string) => void;
  toggleFeed: (id: string) => void;
  setQuantity: (qty: number) => void;
  toggleFavorite: (id: string) => void;
  setSearchQuery: (q: string) => void;
  setActiveCategory: (cat: string | null) => void;
  toggleTheme: () => void;
  toggleSidebar: () => void;
  setExpandedItem: (id: string | null) => void;
  setAllNews: (news: NewsItem[]) => void;
  setLoading: (sourceId: string, loading: boolean) => void;
  setError: (sourceId: string, error: string) => void;
  setCategories: (cats: string[]) => void;
  getFilteredNews: () => NewsItem[];
}

export const useAppStore = create<AppStore>((set, get) => ({
  feeds: [],
  quantityPerFeed: 10,
  favorites: [],
  searchQuery: '',
  activeCategory: null,
  theme: 'dark',
  sidebarOpen: false,
  expandedItemId: null,
  allNews: [],
  loading: {},
  errors: {},
  categories: [],

  setFeeds: (feeds) => {
    saveFeeds(feeds);
    set({ feeds });
  },

  addFeed: (feed) => {
    const feeds = [...get().feeds, feed];
    saveFeeds(feeds);
    set({ feeds });
  },

  removeFeed: (id) => {
    const feeds = get().feeds.filter((f) => f.id !== id);
    saveFeeds(feeds);
    set({ feeds });
  },

  toggleFeed: (id) => {
    const feeds = get().feeds.map((f) =>
      f.id === id ? { ...f, enabled: !f.enabled } : f
    );
    saveFeeds(feeds);
    set({ feeds });
  },

  setQuantity: (qty) => {
    saveQuantity(qty);
    set({ quantityPerFeed: qty });
  },

  toggleFavorite: (id) => {
    const favs = get().favorites;
    const newFavs = favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id];
    saveFavorites(newFavs);
    set({
      favorites: newFavs,
      allNews: get().allNews.map((n) =>
        n.id === id ? { ...n, isFavorite: !n.isFavorite } : n
      ),
    });
  },

  setSearchQuery: (q) => set({ searchQuery: q }),
  setActiveCategory: (cat) => set({ activeCategory: cat }),

  toggleTheme: () => {
    const newTheme = get().theme === 'dark' ? 'light' : 'dark';
    saveTheme(newTheme);
    set({ theme: newTheme });
  },

  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setExpandedItem: (id) => set((s) => ({ expandedItemId: s.expandedItemId === id ? null : id })),

  setAllNews: (news) => set({ allNews: news }),
  setLoading: (sourceId, loading) => set((s) => ({ loading: { ...s.loading, [sourceId]: loading } })),
  setError: (sourceId, error) => set((s) => ({ errors: { ...s.errors, [sourceId]: error } })),
  setCategories: (cats) => set({ categories: cats }),

  getFilteredNews: () => {
    const { allNews, searchQuery, activeCategory, favorites } = get();
    let filtered = allNews;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.description.toLowerCase().includes(q)
      );
    }

    if (activeCategory) {
      if (activeCategory === '__favorites__') {
        filtered = filtered.filter((n) => n.isFavorite);
      } else {
        filtered = filtered.filter((n) => n.tags.includes(activeCategory));
      }
    }

    return filtered;
  },
}));

export function initializeStore(): void {
  const store = useAppStore.getState();
  const feeds = loadFeeds();
  const quantity = loadQuantity();
  const favorites = loadFavorites();
  const theme = loadTheme();

  useAppStore.setState({
    feeds,
    quantityPerFeed: quantity,
    favorites,
    theme,
  });

  const mergedNews = store.allNews.map((n) => ({
    ...n,
    isFavorite: favorites.includes(n.id),
  }));
  useAppStore.setState({ allNews: mergedNews });
}
