export const API_BASE = import.meta?.env?.VITE_API_BASE ?? 'http://localhost:8080';

export async function request(path, { method = 'GET', headers = {}, body } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    credentials: 'include',
    body: body ? JSON.stringify(body) : undefined,
  });

  const json = await res.json().catch(() => null);

  if (!res.ok) {
    const msg = json?.message ?? `HTTP ${res.status}`;
    throw new Error(msg);
  }
  // backend wraps with ApiResponse
  return json?.data ?? json;
}

export function withSession(sessionId) {
  return { 'X-Session-Id': sessionId };
}
