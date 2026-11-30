const textCache = new Map<string, Promise<string>>();
const jsonCache = new Map<string, Promise<unknown>>();

export function fetchNetworkText(base: string, path: string): Promise<string> {
  const url = `${base}${path}`;
  const cached = textCache.get(url);
  if (cached) return cached;
  const request = fetch(url).then(response => {
    if (!response.ok) throw new Error(`Network data returned ${response.status}`);
    return response.text();
  });
  textCache.set(url, request);
  return request;
}

export function fetchNetworkJson<T>(base: string, path: string): Promise<T> {
  const url = `${base}${path}`;
  const cached = jsonCache.get(url);
  if (cached) return cached as Promise<T>;
  const request = fetch(url).then(response => {
    if (!response.ok) throw new Error(`Network data returned ${response.status}`);
    return response.json() as Promise<T>;
  });
  jsonCache.set(url, request);
  return request;
}
