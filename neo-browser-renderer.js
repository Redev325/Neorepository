(() => {
  "use strict";

  const FUNCTION_URL = "https://xxyznoorgjwigconkose.supabase.co/functions/v1/neo-proxy";
  const FRAME_SELECTOR = "iframe.neo-browser-frame";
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
  const FRAME_SANDBOX = [
    "allow-scripts",
    "allow-forms",
    "allow-popups",
    "allow-downloads",
    "allow-pointer-lock",
    "allow-presentation",
    "allow-modals"
  ].join(" ");

  function escapeAttribute(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function insertBase(html, targetUrl) {
    const baseTag = '<base href="' + escapeAttribute(targetUrl) + '" target="_self">';
    const navigationScript = "<scr" + "ipt>(function(){document.addEventListener('click',function(event){var link=event.target&&event.target.closest?event.target.closest('a[href]'):null;if(!link||link.hasAttribute('download')||(link.target&&link.target!=='_self'))return;var address=link.href;if(!address)return;event.preventDefault();parent.postMessage({type:'neo-browser-navigate',url:address},'*');},true);})();</scr" + "ipt>";
    const injected = baseTag + navigationScript;
    if (/<head\b[^>]*>/i.test(html)) {
      return html.replace(/<head\b[^>]*>/i, (head) => head + injected);
    }
    if (/<html\b[^>]*>/i.test(html)) {
      return html.replace(/<html\b[^>]*>/i, (tag) => tag + "<head>" + injected + "</head>");
    }
    return "<!doctype html><html><head>" + injected + "</head><body>" + html + "</body></html>";
  }

  function errorDocument(message, targetUrl) {
    const safeMessage = escapeAttribute(message);
    const safeUrl = escapeAttribute(targetUrl);
    return "<!doctype html><html><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><style>body{margin:0;padding:2rem;background:#111;color:#eee;font:15px system-ui}a{color:#f77}</style></head><body><h2>Unable to display this page</h2><p>" +
      safeMessage + "</p><p><a href=\"" + safeUrl + "\" target=\"_blank\" rel=\"noopener noreferrer\">Open the original website in a new tab</a></p></body></html>";
  }

  async function renderFrame(frame, endpoint) {
    if (frame.dataset.neoRenderRequest === endpoint) return;
    frame.dataset.neoRenderRequest = endpoint;

    let targetUrl;
    try {
      const requestUrl = new URL(endpoint);
      targetUrl = requestUrl.searchParams.get("url");
      if (!targetUrl || !/^https:\/\//i.test(targetUrl)) {
        throw new Error("The page address is not valid.");
      }
      const parsed = new URL(targetUrl);
      targetUrl = parsed.href;
    } catch {
      frame.setAttribute("sandbox", FRAME_SANDBOX);
      frame.srcdoc = errorDocument("The page address is not valid.", "https://neo.pntr.dev/");
      return;
    }

    // The sandbox gives the embedded site an isolated origin, not access to Neo's account or page.
    frame.setAttribute("sandbox", FRAME_SANDBOX);
    frame.removeAttribute("src");
    frame.src = "about:blank";

    try {
      const response = await fetch(endpoint, {
        method: "GET",
        credentials: "omit",
        cache: "no-store",
        redirect: "follow",
        headers: { "Accept": "text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.8" }
      });

      if (!response.ok) {
        throw new Error(response.status === 403
          ? "This address is not in Neo's approved-site list."
          : "The website returned an error (" + response.status + ").");
      }

      const contentType = (response.headers.get("content-type") || "").toLowerCase();
      const source = await response.text();
      if (!source.trim()) throw new Error("The website returned an empty page.");

      const looksLikeHtml = /<!doctype\s+html|<html\b|<head\b|<body\b/i.test(source);
      if (!looksLikeHtml && !contentType.includes("text/html") && !contentType.includes("xhtml")) {
        throw new Error("The destination did not return a webpage.");
      }

      frame.srcdoc = insertBase(source, targetUrl);
    } catch (error) {
      const message = error instanceof Error ? error.message : "The webpage could not be loaded.";
      frame.srcdoc = errorDocument(message, targetUrl);
    }
  }

  function handleNavigation(event) {
    const data = event.data;
    if (!data || data.type !== "neo-browser-navigate" || typeof data.url !== "string") return;

    const frame = Array.from(document.querySelectorAll(FRAME_SELECTOR))
      .find((candidate) => candidate.contentWindow === event.source);
    if (!frame) return;

    try {
      const target = new URL(data.url);
      if (target.protocol !== "https:" || target.username || target.password) return;
      if (target.port && target.port !== "443") return;
      if (!ALLOWED_HOSTS.has(target.hostname.toLowerCase())) return;
      target.hash = "";
      renderFrame(frame, FUNCTION_URL + "?url=" + encodeURIComponent(target.href));
    } catch {
      // Invalid page addresses are ignored.
    }
  }

  window.addEventListener("message", handleNavigation);

  function inspect(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.matches && node.matches(FRAME_SELECTOR)) {
      const src = node.getAttribute("src") || "";
      if (src.startsWith(FUNCTION_URL + "?url=")) renderFrame(node, src);
    }
    if (node.querySelectorAll) {
      node.querySelectorAll(FRAME_SELECTOR).forEach((frame) => {
        const src = frame.getAttribute("src") || "";
        if (src.startsWith(FUNCTION_URL + "?url=")) renderFrame(frame, src);
      });
    }
  }

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "attributes") inspect(mutation.target);
      for (const node of mutation.addedNodes || []) inspect(node);
    }
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["src"]
  });

  document.querySelectorAll(FRAME_SELECTOR).forEach(inspect);
})();
