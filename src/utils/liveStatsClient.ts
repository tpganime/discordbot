// Shared client-side /api/stats deduplication & short TTL cache
// Prevents Nav, Hero, and Status views from hammering the backend simultaneously.

const CACHE_TTL_MS = 15000;
let cachedStatsData: any = null;
let cachedLatencyMs = 0;
let cachedAt = 0;
let inflightPromise: Promise<{ data: any; latency: number } | null> | null = null;

export async function fetchSharedLiveStats(force = false): Promise<{ data: any; latency: number } | null> {
  const now = Date.now();
  if (!force && cachedStatsData && now - cachedAt < CACHE_TTL_MS) {
    return { data: cachedStatsData, latency: cachedLatencyMs };
  }

  if (inflightPromise) {
    return inflightPromise;
  }

  inflightPromise = (async () => {
    const endpoints = ['https://api.fusionhub.in/api/stats', 'https://panel.fusionhub.in/api/stats'];
    for (const url of endpoints) {
      try {
        const start = Date.now();
        const res = await fetch(url, {
          headers: { Accept: 'application/json' },
          signal: AbortSignal.timeout(3000),
        });
        const latency = Date.now() - start;
        if (!res.ok) continue;

        const text = await res.text();
        let data: any = null;
        try {
          data = JSON.parse(text);
        } catch {
          continue;
        }
        if (data && typeof data === 'object') {
          cachedStatsData = data;
          cachedLatencyMs = latency;
          cachedAt = Date.now();
          return { data, latency };
        }
      } catch {
        // Fallback to next endpoint
      }
    }
    return null;
  })();

  try {
    return await inflightPromise;
  } finally {
    inflightPromise = null;
  }
}
