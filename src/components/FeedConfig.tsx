import { useState } from 'react';
import { useAppStore } from '../hooks/store';
import { resetFeeds } from '../utils/storage';
import type { FeedSource } from '../types';

export default function FeedConfig() {
  const feeds = useAppStore((s) => s.feeds);
  const addFeed = useAppStore((s) => s.addFeed);
  const removeFeed = useAppStore((s) => s.removeFeed);
  const toggleFeed = useAppStore((s) => s.toggleFeed);
  const setFeeds = useAppStore((s) => s.setFeeds);

  const [isOpen, setIsOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [error, setError] = useState('');

  const handleAdd = () => {
    setError('');
    if (!newName.trim() || !newUrl.trim()) {
      setError('Name and URL are required');
      return;
    }
    if (!newUrl.startsWith('http')) {
      setError('URL must start with http:// or https://');
      return;
    }
    const id = newName.toLowerCase().replace(/[^a-z0-9]/g, '') + Date.now();
    addFeed({ id, name: newName.trim(), url: newUrl.trim(), enabled: true });
    setNewName('');
    setNewUrl('');
  };

  const handleReset = () => {
    const defaults = resetFeeds();
    setFeeds(defaults);
  };

  const handleToggleEnabled = (feed: FeedSource) => {
    const updated = feeds.map((f) => (f.id === feed.id ? { ...f, enabled: !f.enabled } : f));
    useAppStore.getState().setFeeds(updated);
  };

  return (
    <div className="space-y-2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      >
        <span className="flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          News Sources ({feeds.length})
        </span>
        <svg className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="space-y-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="space-y-2">
            {feeds.map((feed) => (
              <div key={feed.id} className="flex items-center gap-2 group">
                <button
                  onClick={() => handleToggleEnabled(feed)}
                  className={`w-3 h-3 rounded-full shrink-0 transition-colors ${
                    feed.enabled ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                  title={feed.enabled ? 'Disable' : 'Enable'}
                />
                <span className={`text-sm flex-1 truncate ${feed.enabled ? 'text-gray-900 dark:text-gray-100' : 'text-gray-400 dark:text-gray-600 line-through'}`}>
                  {feed.name}
                </span>
                <button
                  onClick={() => removeFeed(feed.id)}
                  className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 transition-opacity"
                  title="Remove"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-3 space-y-2">
            <input
              type="text"
              placeholder="Source name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="w-full px-3 py-1.5 text-sm bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 dark:text-gray-100 placeholder-gray-400"
            />
            <input
              type="url"
              placeholder="RSS URL"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              className="w-full px-3 py-1.5 text-sm bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 dark:text-gray-100 placeholder-gray-400"
            />
            {error && <p className="text-xs text-red-500">{error}</p>}
            <button
              onClick={handleAdd}
              className="w-full px-3 py-1.5 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600 transition-colors"
            >
              + Add Source
            </button>
          </div>

          <button
            onClick={handleReset}
            className="w-full px-3 py-1.5 text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
          >
            Reset to defaults
          </button>
        </div>
      )}
    </div>
  );
}
