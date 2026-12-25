import { Redis } from "@upstash/redis/cloudflare"

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> }
  UPSTASH_REDIS_REST_KV_REST_API_URL?: string
  UPSTASH_REDIS_REST_KV_REST_API_TOKEN?: string
}

/** The page view counter. Everything else on the site is a static file. */
async function views(request: Request, env: Env) {
  const url = env.UPSTASH_REDIS_REST_KV_REST_API_URL
  const token = env.UPSTASH_REDIS_REST_KV_REST_API_TOKEN
  if (!url || !token) return Response.json({ count: null })
  const redis = new Redis({ url, token })
  if (request.method === "POST") {
    return Response.json({ count: await redis.incr("portfolio:views") })
  }
  return Response.json({ count: (await redis.get<number>("portfolio:views")) ?? 0 })
}

const worker = {
  async fetch(request: Request, env: Env) {
    if (new URL(request.url).pathname === "/api/views") return views(request, env)
    return env.ASSETS.fetch(request)
  },
}

export default worker
