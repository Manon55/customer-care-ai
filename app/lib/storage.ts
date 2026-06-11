import type { ContentItem } from "./types";

const KV_KEY = "cx_ai_content";

function getRedis() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const { Redis } = require("@upstash/redis");
  return new Redis({ url, token });
}

// In-memory fallback for local dev (not persisted across restarts)
const localStore: ContentItem[] = [];

export async function getItems(): Promise<ContentItem[]> {
  const redis = getRedis();
  if (!redis) return localStore;
  const data = await redis.lrange(KV_KEY, 0, -1);
  return (data as ContentItem[]).reverse();
}

export async function addItem(item: ContentItem): Promise<void> {
  const redis = getRedis();
  if (!redis) {
    localStore.unshift(item);
    return;
  }
  await redis.rpush(KV_KEY, item);
}

export async function deleteItem(id: string): Promise<void> {
  const redis = getRedis();
  if (!redis) {
    const idx = localStore.findIndex((i) => i.id === id);
    if (idx !== -1) localStore.splice(idx, 1);
    return;
  }
  const items = await getItems();
  const filtered = items.filter((i) => i.id !== id);
  await redis.del(KV_KEY);
  for (const item of filtered.reverse()) {
    await redis.rpush(KV_KEY, item);
  }
}
