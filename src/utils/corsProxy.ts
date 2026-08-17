const PROXY_URL = 'https://syndicate.fallible.net/feed_cors_proxy/';

export function buildProxyUrl(url: string): string {
  return `${PROXY_URL}${encodeURIComponent(url)}`;
}
