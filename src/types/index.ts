export interface FeedSource {
  id: string;
  name: string;
  url: string;
  enabled: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  description: string;
  link: string;
  pubDate: string;
  sourceId: string;
  sourceName: string;
  sourceLogo?: string;
  imageUrl?: string;
  isFavorite: boolean;
  tags: string[];
}

export interface AppState {
  feeds: FeedSource[];
  quantityPerFeed: number;
  favorites: string[];
  searchQuery: string;
  activeCategory: string | null;
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
  expandedItemId: string | null;
}
