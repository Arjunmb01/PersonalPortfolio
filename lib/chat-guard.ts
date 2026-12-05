export const MAX_BODY_BYTES = 32_768;
export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export function validateMessages(value: unknown): ChatMessage[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > 20)
    return null;
  let total = 0;
  for (const message of value) {
    if (
      !message ||
      typeof message !== "object" ||
      (message.role !== "user" && message.role !== "assistant") ||
      typeof message.content !== "string" ||
      !message.content.trim() ||
      message.content.length > 2000
    )
      return null;
    total += message.content.length;
  }
  if (total > 12_000 || value.at(-1).role !== "user") return null;
  return value as ChatMessage[];
}

/** A bounded per-instance fallback. Shared deployments should enforce a shared edge limit too. */
export class RateLimiter {
  private entries = new Map<string, { count: number; expires: number }>();
  private limit: number;
  private windowMs: number;
  private maxEntries: number;
  constructor(limit = 8, windowMs = 60_000, maxEntries = 5000) {
    this.limit = limit;
    this.windowMs = windowMs;
    this.maxEntries = maxEntries;
  }
  allow(key: string, now = Date.now()) {
    const entry = this.entries.get(key);
    if (entry && entry.expires > now) {
      if (entry.count >= this.limit) return false;
      entry.count++;
      return true;
    }
    if (this.entries.size >= this.maxEntries) {
      for (const [storedKey, stored] of this.entries)
        if (stored.expires <= now) this.entries.delete(storedKey);
      if (this.entries.size >= this.maxEntries && !this.entries.has(key))
        return false;
    }
    this.entries.set(key, { count: 1, expires: now + this.windowMs });
    return true;
  }
}

export async function readLimitedBody(request: Request) {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES)
    throw new RangeError("Body too large");
  if (!request.body) throw new SyntaxError("Missing body");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new RangeError("Body too large");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const body = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.length;
  }
  return JSON.parse(
    new TextDecoder("utf-8", { fatal: true }).decode(body),
  ) as unknown;
}
