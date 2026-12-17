const ALLOWED_HOSTS = new Set([
  "trickyclownedout.from-mm.dev",
  "southparkbloodbath.runs-at.dev",
  "spanishbloodbath.from-mm.dev",
  "impostorlegacy.from-mm.dev",
  "indrifnf.from-mm.dev",
  "sonicexeunnofficial.nxtdev.xyz",
  "sonicexerealrestored.devs.surf",
  "vssonicrestored.devs.surf",
  "accelerant.nxtdev.xyz",
  "www.bing.com",
  "www.youtube.com"
]);

const SITE_ORIGIN = "https://neo.pntr.dev";
const FUNCTION_URL = "https://xxyznoorgjwigconkose.supabase.co/functions/v1/neo-proxy";
const MAX_URL_LENGTH = 4096;
const MAX_TEXT_BYTES = 6 * 1024 * 1024;
const MAX_BINARY_BYTES = 20 * 1024 * 1024;
const MAX_REDIRECTS = 5;
const TIMEOUT_MS = 15000;
const DEFAULT_ACCEPT = "text/html,application/xhtml+xml,text/css,image/avif,image/webp,*/*";
const SAFE_CORS_HEADERS = new Set(["accept", "accept-language", "range"]);

class ResponseLimitError extends Error {
  constructor() {
    super("Response size limit exceeded.");
    this.name = "ResponseLimitError";
  }
}

function makeHeaders(origin: string | null): Headers {
  const headers = new Headers({
    "Cache-Control": "private, no-store",
    "Pragma": "no-cache",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Vary": "Origin"
  });
  if (origin === SITE_ORIGIN) {
    headers.set("Access-Control-Allow-Origin", SITE_ORIGIN);
  }
  return headers;
}

function textResponse(status: number, message: string, origin: string | null, extra?: Record<string, string>): Response {
  const headers = makeHeaders(origin);
  headers.set("Content-Type", "text/plain; charset=utf-8");
  for (const [name, value] of Object.entries(extra || {})) headers.set(name, value);
  return new Response(message, { status, headers });
}

function targetUrl(raw: string, base?: string): URL | null {
  try {
    if (typeof raw !== "string" || !raw || raw.length > MAX_URL_LENGTH) return null;
    const url = new URL(raw, base);
    if (url.protocol !== "https:") return null;
    if (url.username || url.password) return null;
    if (url.port && url.port !== "443") return null;
    if (!ALLOWED_HOSTS.has(url.hostname.toLowerCase())) return null;
    url.hash = "";
    return url;
  } catch {
    return null;
  }
}

function safePublicHttpsUrl(raw: string, base?: string): URL | null {
  try {
    const value = raw.replace(/&amp;/gi, "&").replace(/&#0*38;/gi, "&");
    const url = new URL(value, base);
    const host = url.hostname.toLowerCase();
    if (url.protocol !== "https:" || url.username || url.password) return null;
    if (url.port && url.port !== "443") return null;
    if (!host.includes(".") || host.endsWith(".local") || host.endsWith(".localhost") ||
        host.endsWith(".internal") || host.endsWith(".test") ||
        /^\\d{1,3}(?:\\.\\d{1,3}){3}$/.test(host) || host.includes(":")) return null;
    return url;
  } catch {
    return null;
  }
}

function unwrapBingRedirect(raw: string, base: string): string | null {
  try {
    const value = raw.replace(/&amp;/gi, "&").replace(/&#0*38;/gi, "&");
    const url = new URL(value, base);
    const host = url.hostname.toLowerCase();
    if (!(host === "bing.com" || host.endsWith(".bing.com")) ||
        !/^\\/ck\\/a\\/?$/i.test(url.pathname)) return null;

    const wrapped = url.searchParams.get("u") || "";
    if (!wrapped.startsWith("a1")) return null;
    let encoded = wrapped.slice(2).replace(/-/g, "+").replace(/_/g, "/");
    encoded += "=".repeat((4 - encoded.length % 4) % 4);
    const decoded = atob(encoded);
    const destination = safePublicHttpsUrl(decoded);
    return destination ? destination.toString() : null;
  } catch {
    return null;
  }
}

function youtubeEmbedUrl(raw: string): string | null {
  try {
    const url = new URL(raw);
    const host = url.hostname.toLowerCase();
    if (!["youtube.com", "www.youtube.com", "m.youtube.com", "youtu.be"].includes(host)) return null;

    let videoId = "";
    if (host === "youtu.be") videoId = url.pathname.split("/").filter(Boolean)[0] || "";
    else {
      videoId = url.searchParams.get("v") || "";
      if (!videoId) {
        const match = url.pathname.match(/^\\/(?:shorts|live|embed)\\/([A-Za-z0-9_-]{11})(?:[/?]|$)/);
        if (match) videoId = match[1];
      }
    }
    if (!/^[A-Za-z0-9_-]{11}$/.test(videoId)) return null;

    const embed = new URL("https://www.youtube.com/embed/" + videoId);
    const list = url.searchParams.get("list");
    if (list) embed.searchParams.set("list", list);
    return embed.toString();
  } catch {
    return null;
  }
}

function proxiedUrl(raw: string, base: string): string {
  const value = raw.trim();
  if (/^(data:|blob:|javascript:|mailto:|tel:|about:|#)/i.test(value)) return raw;

  const resolved = unwrapBingRedirect(value, base) || value.replace(/&amp;/gi, "&");
  const youtubeEmbed = youtubeEmbedUrl(resolved);
  if (youtubeEmbed) return youtubeEmbed;

  const destination = targetUrl(resolved, base);
  if (destination) return FUNCTION_URL + "?url=" + encodeURIComponent(destination.toString());

  // Public destinations outside the proxy allowlist may still navigate normally in
  // the current iframe. Their own frame policy remains in force; they are not proxied.
  const publicUrl = safePublicHttpsUrl(resolved, base);
  return publicUrl ? publicUrl.toString() : raw;
}

function rewriteCss(css: string, base: string): string {
  return css.replace(/url\(\s*(["']?)([^'")]+)\1\s*\)/gi, (all, _quote, raw) => {
    const next = proxiedUrl(raw, base);
    return next === raw ? all : 'url("' + next + '")';
  });
}

function rewriteHtml(html: string, base: string): string {
  let output = html.replace(/<base\b[^>]*>/gi, "");
  output = output.replace(/<(?:a|img|script|source|video|audio|track|link|iframe|form|object|embed)\b[^>]*>/gi, (tag) => {
    let nextTag = tag.replace(/\b(href|src|poster|action|data)\s*=\s*(["'])(.*?)\2/gi, (all, attr, quote, raw) => {
      if (/^<form\b/i.test(tag) && attr.toLowerCase() === "action") return all;
      const next = proxiedUrl(raw, base);
      return next === raw ? all : attr + "=" + quote + next + quote;
    });
    nextTag = nextTag.replace(/\bsrcset\s*=\s*(["'])(.*?)\1/gi, (all, quote, raw) => {
      const next = raw.split(",").map((part: string) => {
        const bits = part.trim().split(/\s+/);
        if (!bits[0]) return part;
        const mapped = proxiedUrl(bits[0], base);
        return bits.length > 1 ? mapped + " " + bits.slice(1).join(" ") : mapped;
      }).join(", ");
      return "srcset=" + quote + next + quote;
    });
    if (/^<a\b/i.test(tag)) {
      // Keep navigation inside Neo's current browser frame; popups are not opened.
      nextTag = nextTag.replace(/\s+target\s*=\s*(["']).*?\1/gi, "");
      nextTag = nextTag.replace(/\s+target\s*=\s*[^\s>]+/gi, "");
    }
    return nextTag;
  });
  return output.replace(/\bstyle\s*=\s*(["'])(.*?)\1/gi, (all, quote, css) =>
    "style=" + quote + rewriteCss(css, base) + quote
  );
}

async function readLimited(response: Response, limit: number): Promise<Uint8Array> {
  if (!response.body) return new Uint8Array();
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (true) {
      const item = await reader.read();
      if (item.done) break;
      total += item.value.byteLength;
      if (total > limit) {
        await reader.cancel().catch(() => {});
        throw new ResponseLimitError();
      }
      chunks.push(item.value);
    }
  } finally {
    reader.releaseLock();
  }

  const output = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    output.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return output;
}

Deno.serve(async (request: Request) => {
  const origin = request.headers.get("origin");

  if (request.method === "OPTIONS") {
    if (origin !== SITE_ORIGIN) return textResponse(403, "Origin not allowed.", origin);
    const requestedMethod = (request.headers.get("access-control-request-method") || "").toUpperCase();
    const requestedHeaders = (request.headers.get("access-control-request-headers") || "")
      .split(",").map((value) => value.trim().toLowerCase()).filter(Boolean);
    if (!["GET", "HEAD"].includes(requestedMethod) ||
        requestedHeaders.some((header) => !SAFE_CORS_HEADERS.has(header))) {
      return textResponse(403, "Preflight request not allowed.", origin);
    }
    const headers = makeHeaders(origin);
    headers.set("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
    headers.set("Access-Control-Allow-Headers", "Accept, Accept-Language, Range");
    headers.set("Access-Control-Max-Age", "600");
    return new Response(null, { status: 204, headers });
  }

  if (origin && origin !== SITE_ORIGIN) {
    return textResponse(403, "Origin not allowed.", null);
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    return textResponse(405, "Only GET and HEAD are supported.", origin, { "Allow": "GET, HEAD, OPTIONS" });
  }

  const requestUrl = new URL(request.url);
  let current = targetUrl(requestUrl.searchParams.get("url") || "");
  if (!current) {
    return textResponse(403, "Destination is not on Neo's approved HTTPS host list.", origin);
  }

  try {
    let upstream: Response | null = null;

    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      const range = request.headers.get("range") || "";
      const safeRange = /^bytes=\d*-\d*$/.test(range) ? range : "";

      // Do not forward cookies, authorization, referrers, user-agent, or locale headers.
      upstream = await fetch(current.toString(), {
        method: request.method,
        redirect: "manual",
        headers: {
          "Accept": DEFAULT_ACCEPT,
          ...(safeRange ? { "Range": safeRange } : {})
        },
        signal: AbortSignal.timeout(TIMEOUT_MS)
      });

      if (upstream.status < 300 || upstream.status >= 400) break;
      const location = upstream.headers.get("location");
      if (!location) break;
      if (hop === MAX_REDIRECTS) {
        await upstream.body?.cancel().catch(() => {});
        return textResponse(502, "Too many redirects.", origin);
      }
      const next = targetUrl(location, current.toString());
      if (!next) {
        await upstream.body?.cancel().catch(() => {});
        return textResponse(403, "Redirect outside Neo's approved HTTPS host list.", origin);
      }
      await upstream.body?.cancel().catch(() => {});
      current = next;
    }

    if (!upstream) return textResponse(502, "No upstream response.", origin);

    const contentType = upstream.headers.get("content-type") || "application/octet-stream";
    const lowerType = contentType.toLowerCase();
    const isHtml = lowerType.includes("text/html") || lowerType.includes("application/xhtml+xml");
    const isCss = lowerType.includes("text/css");
    const headers = makeHeaders(origin);
    headers.set("Content-Type", contentType);

    // Only pass response headers required for media range handling.
    // Preserve upstream frame restrictions; Neo must not remove a site's embedding policy.
    for (const name of ["content-range", "accept-ranges", "x-frame-options", "content-security-policy"]) {
      const value = upstream.headers.get(name);
      if (value) headers.set(name, value);
    }

    if (request.method === "HEAD") {
      await upstream.body?.cancel().catch(() => {});
      return new Response(null, { status: upstream.status, headers });
    }

    const bytes = await readLimited(upstream, isHtml || isCss ? MAX_TEXT_BYTES : MAX_BINARY_BYTES);
    if (isHtml) {
      const html = new TextDecoder().decode(bytes);
      return new Response(rewriteHtml(html, current.toString()), { status: upstream.status, headers });
    }
    if (isCss) {
      const css = new TextDecoder().decode(bytes);
      return new Response(rewriteCss(css, current.toString()), { status: upstream.status, headers });
    }
    return new Response(bytes, { status: upstream.status, headers });
  } catch (error) {
    if (error instanceof ResponseLimitError) {
      return textResponse(413, "Response exceeded Neo's size limit.", origin);
    }
    const status = error instanceof Error &&
      (error.name === "TimeoutError" || error.name === "AbortError") ? 504 : 502;
    return textResponse(status, status === 504
      ? "The approved destination timed out."
      : "Neo could not retrieve that approved destination.", origin);
  }
});
