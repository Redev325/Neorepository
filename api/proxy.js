"use strict";

const dns = require("node:dns/promises");
const net = require("node:net");

const DEFAULT_ALLOWED_HOSTS = [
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
];

const MAX_URL_LENGTH = 4096;
const MAX_TEXT_BYTES = 6 * 1024 * 1024;
const MAX_BINARY_BYTES = 20 * 1024 * 1024;
const MAX_REDIRECTS = 5;
const TIMEOUT_MS = 15000;

function allowedHosts() {
  const extra = String(process.env.NEO_PROXY_ALLOWED_HOSTS || "")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
  return new Set([...DEFAULT_ALLOWED_HOSTS, ...extra]);
}

function isPublicAddress(address) {
  const version = net.isIP(address);
  if (version === 4) {
    const p = address.split(".").map(Number);
    const [a, b, c] = p;
    if (p.length !== 4 || p.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return false;
    if (a === 0 || a === 10 || a === 127 || a >= 224) return false;
    if (a === 100 && b >= 64 && b <= 127) return false;
    if (a === 169 && b === 254) return false;
    if (a === 172 && b >= 16 && b <= 31) return false;
    if (a === 192 && (b === 0 || b === 168)) return false;
    if (a === 192 && b === 0 && c === 2) return false;
    if (a === 198 && (b === 18 || b === 19 || b === 51)) return false;
    if (a === 203 && b === 0 && c === 113) return false;
    if (a === 255) return false;
    return true;
  }

  if (version === 6) {
    const value = address.toLowerCase();
    if (value === "::" || value === "::1" || value.startsWith("::ffff:")) return false;
    if (value.startsWith("fc") || value.startsWith("fd")) return false;
    if (/^fe[89ab]/.test(value) || value.startsWith("ff")) return false;
    if (value.startsWith("2001:db8:")) return false;
    return /^2[0-9a-f]{3}:/.test(value);
  }

  return false;
}

function parseTarget(raw, base, hosts) {
  try {
    if (typeof raw !== "string" || raw.length > MAX_URL_LENGTH) return null;
    const target = new URL(raw, base);
    if (target.protocol !== "http:" && target.protocol !== "https:") return null;
    if (target.username || target.password) return null;
    if (!hosts.has(target.hostname.toLowerCase())) return null;
    return target;
  } catch {
    return null;
  }
}

async function assertPublicDns(hostname) {
  const records = await dns.lookup(hostname, { all: true, verbatim: true });
  if (!records.length || records.some((record) => !isPublicAddress(record.address))) {
    throw new Error("The destination did not resolve to a public address.");
  }
}

function getProxyOrigin(req) {
  if (process.env.NEO_PROXY_PUBLIC_ORIGIN) {
    return new URL(process.env.NEO_PROXY_PUBLIC_ORIGIN).origin;
  }
  const host = String(req.headers.host || "");
  if (!/^[a-z0-9.-]+(?::\d{1,5})?$/i.test(host)) {
    throw new Error("Invalid request host.");
  }
  const forwardedProto = String(req.headers["x-forwarded-proto"] || "").split(",")[0].trim();
  const protocol = forwardedProto === "http" ? "http" : "https";
  return protocol + "://" + host;
}

function toProxyUrl(raw, base, proxyOrigin, hosts) {
  if (!raw || /^(data:|blob:|javascript:|mailto:|tel:|about:|#)/i.test(String(raw).trim())) {
    return raw;
  }
  try {
    const target = new URL(String(raw).trim(), base);
    if (target.protocol !== "http:" && target.protocol !== "https:") return raw;
    if (!hosts.has(target.hostname.toLowerCase())) return raw;
    return proxyOrigin + "/api/proxy?url=" + encodeURIComponent(target.toString());
  } catch {
    return raw;
  }
}

function rewriteCss(css, base, proxyOrigin, hosts) {
  return css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (all, quote, raw) => {
    const next = toProxyUrl(raw, base, proxyOrigin, hosts);
    return next === raw ? all : 'url("' + next + '")';
  });
}

function rewriteHtml(html, base, proxyOrigin, hosts) {
  html = html.replace(/<base\b[^>]*>/gi, "");
  html = html.replace(/<(?:a|img|script|source|video|audio|track|link|iframe|form|object|embed)\b[^>]*>/gi, (tag) => {
    if (/^<form\b/i.test(tag) && /\bmethod\s*=\s*["']?post\b/i.test(tag)) return tag;
    let result = tag.replace(/\b(href|src|poster|action|data)\s*=\s*(["'])(.*?)\2/gi,
      (all, attr, quote, raw) => {
        const next = toProxyUrl(raw, base, proxyOrigin, hosts);
        return next === raw ? all : attr + "=" + quote + next + quote;
      });
    result = result.replace(/\bsrcset\s*=\s*(["'])(.*?)\1/gi, (all, quote, raw) => {
      const next = raw.split(",").map((part) => {
        const bits = part.trim().split(/\s+/);
        if (!bits[0]) return part;
        const mapped = toProxyUrl(bits[0], base, proxyOrigin, hosts);
        return bits.length > 1 ? mapped + " " + bits.slice(1).join(" ") : mapped;
      }).join(", ");
      return "srcset=" + quote + next + quote;
    });
    return result;
  });
  return html.replace(/\bstyle\s*=\s*(["'])(.*?)\1/gi, (all, quote, css) =>
    "style=" + quote + rewriteCss(css, base, proxyOrigin, hosts) + quote
  );
}

async function readLimited(response, limit) {
  if (!response.body) return Buffer.alloc(0);
  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;

  while (true) {
    const item = await reader.read();
    if (item.done) break;
    const chunk = Buffer.from(item.value);
    total += chunk.length;
    if (total > limit) {
      await reader.cancel().catch(() => {});
      throw new Error("The upstream response exceeded Neo's size limit.");
    }
    chunks.push(chunk);
  }

  return Buffer.concat(chunks, total);
}

function allowedRequestOrigins() {
  const configured = String(process.env.NEO_BROWSER_ORIGINS || "https://neo.pntr.dev");
  const origins = new Set(configured.split(",").map((value) => value.trim()).filter(Boolean));
  if (process.env.NEO_PROXY_PUBLIC_ORIGIN) {
    try {
      origins.add(new URL(process.env.NEO_PROXY_PUBLIC_ORIGIN).origin);
    } catch {
      // An invalid deployment origin is ignored here; getProxyOrigin rejects it.
    }
  }
  return origins;
}

module.exports = async function neoProxy(req, res) {
  const hosts = allowedHosts();
  const method = String(req.method || "GET").toUpperCase();

  if (method !== "GET" && method !== "HEAD") {
    return res.status(405).set("Allow", "GET, HEAD").send("Only GET and HEAD are supported.");
  }

  const origin = req.headers.origin;
  if (origin && !allowedRequestOrigins().has(origin)) {
    return res.status(403).send("This browser API is only available to the Neo website.");
  }

  const raw = typeof req.query?.url === "string" ? req.query.url : "";
  if (!raw) return res.status(400).send("Missing ?url=");
  const target = parseTarget(raw, undefined, hosts);
  if (!target) {
    return res.status(403).send("That destination is not on Neo's approved-site list.");
  }

  let proxyOrigin;
  try {
    proxyOrigin = getProxyOrigin(req);
  } catch {
    return res.status(400).send("Invalid proxy origin.");
  }

  let current = target;
  let upstream;

  try {
    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      await assertPublicDns(current.hostname);
      upstream = await fetch(current.toString(), {
        method,
        redirect: "manual",
        headers: {
          accept: String(req.headers.accept || "text/html,application/xhtml+xml,text/css,image/avif,image/webp,*/*"),
          "accept-language": String(req.headers["accept-language"] || "en-US,en;q=0.8"),
          ...(req.headers.range ? { range: String(req.headers.range) } : {})
        },
        signal: AbortSignal.timeout(TIMEOUT_MS)
      });

      if (upstream.status < 300 || upstream.status >= 400) break;
      const location = upstream.headers.get("location");
      if (!location) break;
      if (hop === MAX_REDIRECTS) {
        return res.status(502).send("Too many redirects.");
      }
      const next = parseTarget(location, current, hosts);
      if (!next) return res.status(403).send("The destination redirected outside Neo's approved-site list.");
      current = next;
    }

    if (!upstream) return res.status(502).send("The destination did not return a response.");

    const contentType = upstream.headers.get("content-type") || "application/octet-stream";
    const lowerType = contentType.toLowerCase();
    const isHtml = lowerType.includes("text/html") || lowerType.includes("application/xhtml+xml");
    const isCss = lowerType.includes("text/css");
    const maxBytes = isHtml || isCss ? MAX_TEXT_BYTES : MAX_BINARY_BYTES;

    res.status(upstream.status);
    res.setHeader("Content-Type", contentType);
    res.setHeader("Cache-Control", "private, no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Cross-Origin-Resource-Policy", "same-origin");

    for (const name of ["content-security-policy", "x-frame-options", "permissions-policy", "last-modified", "etag"]) {
      const value = upstream.headers.get(name);
      if (value) res.setHeader(name, value);
    }

    if (method === "HEAD") return res.end();

    const bytes = await readLimited(upstream, maxBytes);
    if (isHtml) {
      const html = rewriteHtml(bytes.toString("utf8"), current.toString(), proxyOrigin, hosts);
      return res.send(html);
    }
    if (isCss) {
      const css = rewriteCss(bytes.toString("utf8"), current.toString(), proxyOrigin, hosts);
      return res.send(css);
    }
    return res.send(bytes);
  } catch (error) {
    console.error("Neo proxy request failed:", error && error.message ? error.message : "Unknown error");
    if (upstream && upstream.body) await upstream.body.cancel().catch(() => {});
    const status = error && error.name === "TimeoutError" ? 504 : 502;
    return res.status(status).send(status === 504 ? "The destination timed out." : "Neo could not retrieve that approved destination.");
  }
};
