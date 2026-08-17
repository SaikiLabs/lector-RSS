import type { FeedSource } from '../types';

export const DEFAULT_FEEDS: FeedSource[] = [
  { id: 'bbc', name: 'BBC News', url: 'https://feeds.bbci.co.uk/news/world/rss.xml', enabled: true },
  { id: 'cnbc', name: 'CNBC', url: 'https://www.cnbc.com/id/100727362/device/rss/rss.html', enabled: true },
  { id: 'aljazeera', name: 'Al Jazeera', url: 'https://www.aljazeera.com/xml/rss/all.xml', enabled: true },
  { id: 'guardian', name: 'The Guardian', url: 'https://www.theguardian.com/world/rss', enabled: true },
  { id: 'npr', name: 'NPR', url: 'https://feeds.npr.org/1001/rss.xml', enabled: true },
  { id: 'dw', name: 'DW News', url: 'https://rss.dw.com/rdf/rss-en-world', enabled: true },
  { id: 'france24', name: 'France 24', url: 'https://www.france24.com/en/rss', enabled: true },
  { id: 'rt', name: 'RT News', url: 'https://www.rt.com/rss/news/', enabled: true },
  { id: 'yahoo', name: 'Yahoo News', url: 'https://news.yahoo.com/rss/world', enabled: true },
  { id: 'googlenews', name: 'Google News', url: 'https://news.google.com/rss/search?q=world+news&hl=en-US&gl=US&ceid=US:en', enabled: true },
];
