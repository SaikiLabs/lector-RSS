import { XMLParser } from 'fast-xml-parser';
import type { NewsItem } from '../types';
import { buildProxyUrl } from './corsProxy';

function generateId(title: string, sourceId: string): string {
  return `${sourceId}-${title.replace(/[^a-zA-Z0-9]/g, '').substring(0, 50)}`;
}

function extractImageUrl(item: Record<string, unknown>): string | undefined {
  if (typeof item['media:content'] === 'object' && item['media:content']?.$?.url) {
    return item['media:content'].$.url;
  }
  if (typeof item['media:thumbnail'] === 'object' && item['media:thumbnail']?.$?.url) {
    return item['media:thumbnail'].$.url;
  }
  const description = item.description || item.summary || '';
  const match = String(description).match(/<img[^>]+src=["']([^"']+)["']/);
  return match ? match[1] : undefined;
}

function extractTags(item: Record<string, unknown>): string[] {
  const tags: string[] = [];
  if (item.category) {
    const cats = Array.isArray(item.category) ? item.category : [item.category];
    for (const cat of cats) {
      if (typeof cat === 'string') {
        tags.push(cat);
      } else if (typeof cat === 'object' && cat && '_text' in cat) {
        tags.push(String(cat._text));
      }
    }
  }
  return tags;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

export async function fetchFeed(
  url: string,
  sourceId: string,
  sourceName: string,
  quantity: number
): Promise<NewsItem[]> {
  const proxyUrl = buildProxyUrl(url);
  const response = await fetch(proxyUrl);

  if (!response.ok) {
    throw new Error(`Failed to fetch feed: ${response.statusText}`);
  }

  const xml = await response.text();
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: '$',
    textNodeName: '_text',
  });

  const result = parser.parse(xml);

  let items: Record<string, unknown>[] = [];

  if (result.rss?.channel?.item) {
    items = Array.isArray(result.rss.channel.item)
      ? result.rss.channel.item
      : [result.rss.channel.item];
  } else if (result.feed?.entry) {
    items = Array.isArray(result.feed.entry)
      ? result.feed.entry
      : [result.feed.entry];
  } else if (result['rdf:RDF']?.item) {
    items = Array.isArray(result['rdf:RDF'].item)
      ? result['rdf:RDF'].item
      : [result['rdf:RDF'].item];
  }

  const channelLogo =
    result.rss?.channel?.image?.url ||
    result.feed?.logo?._text ||
    result['rdf:RDF']?.image?.url;

  return items.slice(0, quantity).map((item) => {
    const title = String(item.title?._text || item.title || 'Untitled');
    const link = String(item.link?._text || item.link?.$?.href || item.link || '#');
    const description = stripHtml(
      String(item.description?._text || item.description || item.summary?._text || item.summary || '')
    );

    return {
      id: generateId(title, sourceId),
      title,
      description: description.substring(0, 300),
      link,
      pubDate: String(item.pubDate?._text || item.pubDate || item.published?._text || item.published || ''),
      sourceId,
      sourceName,
      sourceLogo: channelLogo,
      imageUrl: extractImageUrl(item),
      isFavorite: false,
      tags: extractTags(item),
    };
  });
}
