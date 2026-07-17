import "server-only";

export async function sendWebhook(url: string | undefined, payload: Record<string, unknown>) {
  if (!url) return null;
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    return response.ok ? response : null;
  } catch {
    return null;
  }
}
