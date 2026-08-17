import { useEffect } from 'react';
import { useAppStore } from '../hooks/store';
import { loadFeeds, loadQuantity, loadFavorites, loadTheme } from '../utils/storage';

export default function AppInit() {
  useEffect(() => {
    const feeds = loadFeeds();
    const quantity = loadQuantity();
    const favorites = loadFavorites();
    const theme = loadTheme();

    useAppStore.setState({ feeds, quantityPerFeed: quantity, favorites, theme });

    document.documentElement.classList.toggle('dark', theme === 'dark');

    useAppStore.getState().allNews.forEach((item) => {
      if (favorites.includes(item.id) !== item.isFavorite) {
        useAppStore.getState().toggleFavorite(item.id);
      }
    });
  }, []);

  return null;
}
