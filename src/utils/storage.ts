import { DEFAULT_FEEDS } from './defaultFeeds';
import type { FeedSource } from '../types';

const FEEDS_KEY = 'rss-reader-feeds';
const QUANTITY_KEY = 'rss-reader-quantity';
const FAVORITES_KEY = 'rss-reader-favorites';
const THEME_KEY = 'rss-reader-theme';

function safeGet<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
}

function safeSet(key: string, value: unknown): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    console.warn('Failed to save to localStorage');
  }
}

export function loadFeeds(): FeedSource[] {
  return safeGet<FeedSource[]>(FEEDS_KEY, DEFAULT_FEEDS);
}

export function saveFeeds(feeds: FeedSource[]): void {
  safeSet(FEEDS_KEY, feeds);
}

export function loadQuantity(): number {
  return safeGet<number>(QUANTITY_KEY, 10);
}

export function saveQuantity(qty: number): void {
  safeSet(QUANTITY_KEY, qty);
}

export function loadFavorites(): string[] {
  return safeGet<string[]>(FAVORITES_KEY, []);
}

export function saveFavorites(favs: string[]): void {
  safeSet(FAVORITES_KEY, favs);
}

export function loadTheme(): 'light' | 'dark' {
  return safeGet<'light' | 'dark'>(THEME_KEY, 'dark');
}

export function saveTheme(theme: 'light' | 'dark'): void {
  safeSet(THEME_KEY, theme);
}

export function resetFeeds(): FeedSource[] {
  saveFeeds(DEFAULT_FEEDS);
  return DEFAULT_FEEDS;
}
