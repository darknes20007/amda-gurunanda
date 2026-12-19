const DEFAULT_BASE_URL = "https://app.dropanas.com/api/v1";
const DEFAULT_PRODUCT_ID = "21131";
const LOW_STOCK_THRESHOLD = 20;
const FETCH_TIMEOUT_MS = 7000;

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Accept",
};

function jsonResponse(body, cacheControl = "no-store", status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cacheControl,
      ...CORS_HEADERS,
    },
  });
}

export function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

export async function onRequestGet(context) {
  const { request, env = {} } = context;

  const apiKey = String(env.DROPANAS_LIVE_KEY || env.DROPANAS_API_KEY || "").trim();
  const productId = String(env.DROPANAS_PRODUCT_ID || DEFAULT_PRODUCT_ID).trim();
  const baseUrl = String(env.DROPANAS_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, "");

  if (!apiKey) {
    return jsonResponse({ ok: false, configured: false, stock: null }, "no-store", 200);
  }

  let cache = null;
  let cacheKey = null;
  try {
    if (typeof caches !== "undefined" && caches?.default) {
      cache = caches.default;
      cacheKey = new Request(new URL("/api/stock", request.url).toString(), {
        method: "GET",
      });
      const cached = await cache.match(cacheKey);
      if (cached) {
        return cached;
      }
    }
  } catch {
    cache = null;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const upstreamUrl = `${baseUrl}/productos/${encodeURIComponent(productId)}`;
    const upstreamRes = await fetch(upstreamUrl, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
      },
      signal: controller.signal,
    });

    if (!upstreamRes.ok) {
      return jsonResponse(
        {
          ok: false,
          configured: true,
          stock: null,
          error: `upstream_http_${upstreamRes.status}`,
        },
        "no-store",
        200
      );
    }

    const payload = await upstreamRes.json();
    const data = payload?.data || payload || {};
    const rawDistributed = data.stock_distribuido;
    const rawPhysical = data.stock_fisico_total;
    const rawStock =
      rawDistributed !== undefined && rawDistributed !== null
        ? Number(rawDistributed)
        : Number(rawPhysical);

    if (!Number.isFinite(rawStock)) {
      return jsonResponse(
        {
          ok: false,
          configured: true,
          stock: null,
          error: "invalid_stock_payload",
        },
        "no-store",
        200
      );
    }

    const stock = Math.max(0, Math.floor(rawStock));
    const physicalStock = Number.isFinite(Number(rawPhysical))
      ? Math.max(0, Math.floor(Number(rawPhysical)))
      : stock;
    const status =
      stock <= 0 ? "out_of_stock" : stock < LOW_STOCK_THRESHOLD ? "low_stock" : "in_stock";

    const response = jsonResponse(
      {
        ok: true,
        configured: true,
        productId: Number(productId) || productId,
        stock,
        physicalStock,
        status,
        updatedAt: new Date().toISOString(),
      },
      "public, max-age=60, s-maxage=300, stale-while-revalidate=60",
      200
    );

    if (cache && cacheKey && typeof context.waitUntil === "function") {
      try {
        context.waitUntil(cache.put(cacheKey, response.clone()));
      } catch {
        // Ignora fallos de caché en entornos locales
      }
    }

    return response;
  } catch {
    return jsonResponse(
      {
        ok: false,
        configured: true,
        stock: null,
        error: "upstream_unavailable",
      },
      "no-store",
      200
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
