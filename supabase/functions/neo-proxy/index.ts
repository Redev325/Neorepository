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
const MAX_TEXT_BYTES = 6 * 1024 * 1024;

function targetUrl(raw: string, base?: string): URL | null {
  try {
    if (!raw || raw.length > 4096) return null;
    const url = new URL(raw, base);
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    if (url.username || url.password || !ALLOWED_HOSTS.has(url.hostname.toLowerCase())) return null;
    return url;
  } catch { return null; }
}
function proxiedUrl(raw: string, base: string): string {
  const value = raw.trim();
  if (/^(data:|blob:|javascript:|mailto:|tel:|about:|#)/i.test(value)) return raw;
  const destination = targetUrl(value, base);
  return destination ? FUNCTION_URL + "?url=" + encodeURIComponent(destination.toString()) : raw;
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
    return nextTag;
  });
  return output.replace(/\bstyle\s*=\s*(["'])(.*?)\1/gi, (all, quote, css) =>
    "style=" + quote + rewriteCss(css, base) + quote
  );
}
Deno.serve(async (request: Request) => {
  const origin = request.headers.get("origin");
  const corsHeaders = new Headers({
    "Access-Control-Allow-Origin": SITE_ORIGIN,
    "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "Range, Accept, Accept-Language",
    "Vary": "Origin"
  });
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders });
  if (origin && origin !== SITE_ORIGIN) return new Response("Origin not allowed.", { status: 403, headers: corsHeaders });
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Only GET and HEAD are supported.", { status: 405, headers: corsHeaders });
  }
  let current = targetUrl(new URL(request.url).searchParams.get("url") || "");
  if (!current) return new Response("Destination is not on Neo's approved-site list.", { status: 403, headers: corsHeaders });

  try {
    let upstream: Response | null = null;
    for (let hop = 0; hop <= 5; hop++) {
      upstream = await fetch(current.toString(), {
        method: request.method,
        redirect: "manual",
        headers: {
          "Accept": request.headers.get("accept") || "text/html,application/xhtml+xml,text/css,image/avif,image/webp,*/*",
          "Accept-Language": request.headers.get("accept-language") || "en-US,en;q=0.8",
          ...(request.headers.get("range") ? { "Range": request.headers.get("range")! } : {})
        },
        signal: AbortSignal.timeout(15000)
      });
      if (upstream.status < 300 || upstream.status >= 400) break;
      const location = upstream.headers.get("location");
      if (!location) break;
      if (hop === 5) return new Response("Too many redirects.", { status: 502, headers: corsHeaders });
      const next = targetUrl(location, current.toString());
      if (!next) return new Response("Redirect outside Neo's approved-site list.", { status: 403, headers: corsHeaders });
      current = next;
    }
    if (!upstream) return new Response("No upstream response.", { status: 502, headers: corsHeaders });

    const contentType = upstream.headers.get("content-type") || "application/octet-stream";
    const isHtml = /text\/html|application\/xhtml\+xml/i.test(contentType);
    const isCss = /text\/css/i.test(contentType);
    const headers = new Headers(corsHeaders);
    headers.set("Content-Type", contentType);
    headers.set("Cache-Control", "private, no-store");
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    for (const name of ["content-range", "accept-ranges", "last-modified", "etag"]) {
      const value = upstream.headers.get(name);
      if (value) headers.set(name, value);
    }
    if (request.method === "HEAD") return new Response(null, { status: upstream.status, headers });

    if (isHtml || isCss) {
      const body = await upstream.text();
      if (new TextEncoder().encode(body).byteLength > MAX_TEXT_BYTES) {
        return new Response("Response exceeded Neo's text-size limit.", { status: 413, headers: corsHeaders });
      }
      headers.delete("content-length");
      const rewritten = isHtml ? rewriteHtml(body, current.toString()) : rewriteCss(body, current.toString());
      return new Response(rewritten, { status: upstream.status, headers });
    }
    return new Response(upstream.body, { status: upstream.status, headers });
  } catch (error) {
    console.error("Neo proxy request failed:", error instanceof Error ? error.message : "Unknown error");
    return new Response("Neo could not retrieve that approved destination.", { status: 502, headers: corsHeaders });
  }
});