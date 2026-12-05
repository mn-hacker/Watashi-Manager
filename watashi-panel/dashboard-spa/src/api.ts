// API layer for the watashi SPA. Every call goes through here so pages stay
// declarative; if the panel backend is unreachable (standalone preview) a page
// can fall back to demo data via withFallback.

export type ApiResult<T> = { ok: true; data: T } | { ok: false; error: string };

async function request<T>(url: string): Promise<ApiResult<T>> {
  try {
    const res = await fetch(url, { credentials: 'same-origin', headers: { Accept: 'application/json' } });
    if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
    return { ok: true, data: (await res.json()) as T };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'network error' };
  }
}

export const api = { get: <T,>(url: string) => request<T>(url) };

export function withFallback<T>(live: ApiResult<T>, demo: T): T {
  return live.ok ? live.data : demo;
}
