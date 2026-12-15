# Neo

## Browser and API

Neo's repository contains the public frontend and static assets. The independent API handlers are in `api/`:

- `api/proxy.js` provides a limited reverse-proxy endpoint for explicitly approved Neo destinations.
- `api/search.js` routes Neo's own site search to `/Explore?q=...`.
- `server.js` mounts both endpoints when the project runs on Node.js.

The proxy is not an unrestricted public relay. Its default approved destinations are the Neo game hosts listed in `api/proxy.js` plus the configured search/video entry hosts. Additional exact hostnames can be added through the server-side `NEO_PROXY_ALLOWED_HOSTS` environment variable (comma-separated). Redirects are checked against the same allowlist. Private-network destinations are rejected. The handler supports GET and HEAD only and does not forward visitor cookies, authorization headers, or other credentials.

Neo preserves upstream security headers such as Content-Security-Policy and X-Frame-Options. Some sites may still refuse to display in an iframe, require authentication, or depend on WebSockets, service workers, or unsupported browser features. Neo does not bypass sign-in requirements, network restrictions, or a site's access rules.

## Hosting requirement

GitHub Pages only serves static files; it does not execute `api/*.js` or `server.js`. The API files are now present and the Node server can run them, but they will not be live at `neo.pntr.dev` until the domain is connected to a compatible Node.js or serverless runtime. The current CNAME/GitHub Pages setup has not been changed, and no new hosting provider or DNS record has been configured.

For a separate API hostname, set `NEO_PROXY_PUBLIC_ORIGIN` to that API's HTTPS origin and `NEO_BROWSER_ORIGINS` to the exact Neo website origin(s). Keep these settings server-side. The browser frontend now calls the same-origin `/api/proxy` endpoint for address-bar navigation and search results. This only works after the runtime and DNS route are live; GitHub Pages cannot execute those API handlers.

## Cursor and game viewer

The existing Neo cursor effects remain part of the parent website. The browser iframe retains the permissions required for fullscreen, autoplay, gamepad, and pointer-lock where the destination site supports them.

## Performance

The proxy applies short timeouts, response-size limits, and no-store caching. Sites may still enforce their own security and access rules.

## Text Randomizer

The homepage random-text feature and its settings are part of the frontend. Its wording and display preferences are controlled by the Neo site.

## Separate proxy backend (GitHub source)

The website remains on GitHub Pages. The proxy runs as a separate Node service built from this repository's `Dockerfile` (entry point: `proxy-server.js`). The container exposes:

- `GET /api/health` — health check
- `GET /api/proxy?url=<approved-url>` and `HEAD` — allowlisted proxy requests

Set these server-side environment values on the container host:

- `NEO_PROXY_PUBLIC_ORIGIN`: the exact public HTTPS origin of the proxy service (no path).
- `NEO_BROWSER_ORIGINS`: `https://neo.pntr.dev` plus the proxy origin, comma-separated.
- `NEO_PROXY_ALLOWED_HOSTS`: optional comma-separated additions to the built-in approved host list.

After the service has a public HTTPS URL, set that exact URL in `proxy-config.js` as `window.NEO_PROXY_ORIGIN`. Until then, the browser intentionally falls back to the website origin and the live proxy route will still 404 on GitHub Pages. Do not set this to a made-up URL. The proxy is allowlisted and is not an open proxy.

GitHub Actions checks the Node API and builds/tests the container. It does not itself host the running API.
